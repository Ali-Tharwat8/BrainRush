import prisma from '#src/config/prisma.js';
import { 
  partyStates, 
  setPlayerReady, 
  removeUserFromPartyState,
  getPartyState 
} from '#src/utils/game/partyStateStore.js';

export const registerPartyHandlers = (io, socket) => {

  socket.on("join_party_session", async (roomCode) => {
    const userId = socket.user.id;

    if (socket.data.lobbyRoom && socket.data.lobbyRoom !== roomCode) {
       removeUserFromPartyState(socket.data.lobbyRoom, userId);
       socket.leave(socket.data.lobbyRoom);
    }

    const participant = await prisma.partyParticipant.findUnique({
      where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } }
    });

    if (!participant) {
      return socket.emit("error", { message: "Access Denied: Not a member" });
    }

    socket.join(roomCode);
    socket.data.lobbyRoom = roomCode; 

    setPlayerReady(roomCode, userId, false);

    const currentState = getPartyState(roomCode);
    socket.emit("party_state_sync", currentState);
    
    const currentUserData = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            username: true,
            userProfile: { 
                select: { displayName: true, avatarUrl: true } 
            },
            equippedAccessory: {
                select: { framePhoto: true, fontColor: true, fontType: true }
            }
        }
    });

    const profile = currentUserData.userProfile || {};
    const accessory = currentUserData.equippedAccessory || {};

    const payloadData = {
        userId: userId,
        username: currentUserData.username,
        isHost: participant.isHost,
        isReady: false,

        displayName: profile.displayName || currentUserData.username,
        avatarUrl: profile.avatarUrl || "https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg",

        framePhoto: accessory.framePhoto || null,
        fontColor: accessory.fontColor || "#FFFFFF",
        fontType: accessory.fontType || "sans-serif"
    };

    socket.to(roomCode).emit("party_update", {
      type: "PLAYER_JOINED",
      payload: payloadData
    });
  });

  socket.on("toggle_ready", (data) => {
    const { roomCode, isReady } = data;
    const userId = socket.user.id;
    
    if (socket.data.lobbyRoom !== roomCode) return;

    setPlayerReady(roomCode, userId, isReady);

    io.to(roomCode).emit("party_update", {
      type: "PLAYER_STATUS",
      payload: { userId, username: socket.user.username, isReady }
    });
  });

  socket.on("register_game_connection", (roomCode) => {
    socket.join(roomCode);
    socket.data.gameRoom = roomCode;
    console.log(`🎮 Game Connection: ${socket.user.username} in ${roomCode}`);
  });

  socket.on("disconnect", async () => {
    const lobbyCode = socket.data.lobbyRoom;
    const gameCode = socket.data.gameRoom;
    const userId = socket.user.id;

    if (gameCode) {
        console.log(`⚠️ User ${socket.user.username} disconnected from GAME ${gameCode}`);
        await prisma.userProfile.update({
             where: { userId: userId },
             data: { status: 'offline' }
        }).catch(() => {}); 
        
        return; 
    }

    if (lobbyCode) {
        console.log(`⚠️ User ${socket.user.username} disconnected from LOBBY ${lobbyCode}`);
        await handleLobbyDisconnect(io, socket, lobbyCode);
    }
  });
};

async function handleLobbyDisconnect(io, socket, roomCode) {
  const userId = socket.user.id;

  // 1. RAM Cleanup
  removeUserFromPartyState(roomCode, userId);
  
  // 2. Clear Socket
  socket.leave(roomCode);
  socket.data.lobbyRoom = null;

  try {
    // 3. Multi-Tab Check
    const socketsInRoom = await io.in(roomCode).fetchSockets();
    const isUserActive = socketsInRoom.some(s => s.user.id === userId);
    if (isUserActive) return;

    // 4. DB Cleanup
    await prisma.$transaction(async (tx) => {
        const party = await tx.party.findUnique({
            where: { roomCode },
            select: { status: true }
        });

        if (party && party.status !== 'waiting') return;

        const participant = await tx.partyParticipant.findUnique({
            where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } }
        });

        if (!participant) return; 

        const wasHost = participant.isHost;

        await tx.partyParticipant.delete({
             where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } }
        });

        await tx.userProfile .update({
             where: { userId: userId },
             data: { status: 'online' }
        });

        const remaining = await tx.partyParticipant.findMany({
            where: { partyRoomCode: roomCode },
            include: { user: true },
            orderBy: { joinedAt: 'asc' }
        });

        if (remaining.length === 0) {
             await tx.party.delete({ where: { roomCode } });
        } else if (wasHost) {
             const newHost = remaining[0];
             await tx.partyParticipant.update({
                 where: { userId_partyRoomCode: { userId: newHost.userId, partyRoomCode: roomCode } },
                 data: { isHost: true }
             });
             
             io.to(roomCode).emit("party_update", {
                 type: "HOST_PROMOTED",
                 payload: { username: newHost.user.username }
             });
        }
    });

    io.to(roomCode).emit("party_update", {
        type: "PLAYER_LEFT",
        username: socket.user.username,
        userId: userId
    });

  } catch (err) {
      if (err.code !== 'P2025') console.error(err);
  }
}