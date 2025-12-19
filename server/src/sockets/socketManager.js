import prisma from '#src/config/prisma.js';

export const handleDisconnect = async (io, socket) => {
  const userId = socket.user?.id;
  const username = socket.user?.username;

  if (!userId) return;

  console.log(`🔌 Disconnected: ${username} (${socket.id})`);

  try {
    // ============================================================
    // 1. GLOBAL: MARK USER OFFLINE (Targeting UserProfile)
    // ============================================================
    await prisma.userProfile.update({
      where: { userId: userId },
      data: { 
        status: "offline", 
        lastSeenAt: new Date() 
      },
    }).catch(err => console.warn("Could not update offline status:", err.message));

    // ============================================================
    // 2. CHECK: WERE THEY IN A PARTY OR GAME?
    // ============================================================
    const participant = await prisma.partyParticipant.findFirst({
      where: { userId: userId },
      include: { party: true }
    });

    if (!participant) return;

    const { party } = participant;
    const roomCode = party.roomCode;

    // ============================================================
    // CASE A: DISCONNECTING FROM ACTIVE GAME (Playing/Finished)
    // ============================================================
    if (party.status === 'playing' || party.status === 'finished') {
        console.log(`⚠️ User ${username} disconnected from ACTIVE GAME ${roomCode}`);
        io.to(roomCode).emit("player_disconnected", { username });
        return; 
    }

    // ============================================================
    // CASE B: DISCONNECTING FROM LOBBY (Waiting)
    // ============================================================
    if (party.status === 'waiting') {
        console.log(`👋 User ${username} left LOBBY ${roomCode}`);

        // 1. Remove from DB
        await prisma.partyParticipant.delete({
            where: { id: participant.id }
        });

        // 2. Handle Host Migration
        if (participant.isHost) {
            const nextPlayer = await prisma.partyParticipant.findFirst({
                where: { partyRoomCode: roomCode },
                orderBy: { joinedAt: 'asc' }
            });

            if (nextPlayer) {
                await prisma.partyParticipant.update({
                    where: { id: nextPlayer.id },
                    data: { isHost: true }
                });
                await prisma.party.update({
                    where: { roomCode },
                    data: { creatorId: nextPlayer.userId }
                });
                console.log(`👑 New Host assigned in ${roomCode}`);
            } else {
                await prisma.party.delete({ where: { roomCode } });
                console.log(`🗑️ Party ${roomCode} deleted (empty)`);
                return;
            }
        }

        // 3. Broadcast to Room
        const updatedParticipants = await prisma.partyParticipant.findMany({
            where: { partyRoomCode: roomCode },
            include: { 
                user: { 
                    select: { 
                        username: true, 
                        userProfile: {
                            select: { avatarUrl: true, displayName: true }
                        }
                    } 
                } 
            }
        });

        io.to(roomCode).emit("party_updated", updatedParticipants);
    }

  } catch (err) {
    console.error("🔥 Error handling disconnect:", err);
  }
};


export const handleConnection = async (io, socket) => {
  const userId = socket.user?.id;
  const username = socket.user?.username;

  if (!userId) return;

  console.log(`🔌 Connected: ${username} (${socket.id})`);

  try {
    // ============================================================
    // 1. GLOBAL: MARK USER online (Targeting UserProfile)
    // ============================================================
    await prisma.userProfile.update({
      where: { userId: userId },
      data: { status: "online" },
    }).catch(err => console.warn("Could not update online status:", err.message));

    // ============================================================
    // 2. RECONNECTION LOGIC
    // ============================================================
    const activeSession = await prisma.partyParticipant.findFirst({
      where: { userId: userId },
      include: { party: true }
    });

    if (activeSession) {
      const roomCode = activeSession.partyRoomCode;
      const gameStatus = activeSession.party.status;

      if (gameStatus === 'playing' || gameStatus === 'finished') {
          console.log(`🔄 User ${username} auto-rejoining active game ${roomCode}`);
          
          socket.join(roomCode);
          socket.data.currentRoom = roomCode;

          socket.emit("rejoined_game", { 
              roomCode, 
              gameType: activeSession.party.gameType 
          });
      }
    }

  } catch (err) {
    console.error("🔥 Error handling connection:", err);
  }
};