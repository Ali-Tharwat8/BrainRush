

import prisma from '#src/config/prisma.js';
import AppError from '#src/utils/appError.js';
import { createPartySchema, joinPartySchema } from '#src/validators/game/partySchema.js';
import { pendingRematches } from '#src/utils/game/rematchStore.js';
import { getPartyState, clearPartyState, removeUserFromPartyState } from '#src/utils/game/partyStateStore.js'; 

// --- UTILITY: ROOM CODE GENERATOR ---
// Generates a random 6-character alphanumeric code for party identification
const generateRoomCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

// Maximum number of players allowed in a single party
const MAX_PARTICIPANTS = 8;

// ============================================================
// 1. CREATE PARTY (Host Action)
// ============================================================
export const createParty = async (req, res, next) => {
  try {
    const { name, gameType, type } = createPartySchema.parse(req.body);
    const userId = req.user.id;
    
    // MAX RETRIES: Prevents infinite loops if namespace is full
    let retries = 5;
    let party = null;

    while (retries > 0) {
        try {
            const roomCode = generateRoomCode();

            party = await prisma.$transaction(async (tx) => {
                const newParty = await tx.party.create({
                    data: {
                        roomCode,
                        name,
                        gameType,
                        type,
                        status: "waiting",
                        creatorId: userId,
                        quizPackId: gameType === "Quiz" ? req.body.quizPackId : null,
                        participants: {
                            create: { userId, isHost: true }
                        }
                    }
                });

                await tx.userProfile.update({
                    where: { userId: userId },
                    data: { status: 'inParty' } 
                });

                return newParty;
            });
            
         
            break; 

        } catch (error) {
            // P2002 = Unique constraint failed (Room code collision)
            if (error.code === 'P2002') {
                retries--;
                if (retries === 0) throw new AppError("Failed to generate unique room code. Please try again.", 500);
                continue; // Try again with new code
            }
            throw error; // Rethrow other errors
        }
    }

    res.status(201).json({
      status: "success",
      message: "Party created successfully",
      data: { 
        roomCode: party.roomCode, 
        name: party.name, 
        gameType: party.gameType 
      }
    });

  } catch (error) {
    next(error);
  }
};

// ============================================================
// 2. JOIN PARTY
// ============================================================
export const joinParty = async (req, res, next) => {
  try {
    const { roomCode } = joinPartySchema.parse(req.body);
    const userId = req.user.id;

    let party = await prisma.party.findUnique({
      where: { roomCode },
      include: { participants: true }
    });

    // --- REMATCH LAZY CREATION LOGIC ---
    if (!party) {
        const pendingConfig = pendingRematches.get(roomCode);
        
        if (pendingConfig) {
       
          
          party = await prisma.$transaction(async (tx) => {
            const newParty = await tx.party.create({
              data: {
                roomCode: roomCode,
                name: pendingConfig.name,
                gameType: pendingConfig.gameType,
                type: pendingConfig.type,
                status: "waiting",
                creatorId: userId,
                quizPackId: pendingConfig.quizPackId,
                participants: {
              
                  create: { userId: userId, isHost: true } 
                }
              },
              include: { participants: true }
            });

            await tx.userProfile.update({
              where: { userId: userId },
              data: { status: 'inParty' }
            });

            return newParty;
          });
          
          pendingRematches.delete(roomCode);
          
          return res.status(200).json({
              status: "success",
              message: "Rematch started!",
              data: { roomCode: party.roomCode, name: party.name }
          });
        }
        
        return next(new AppError("Party not found", 404));
    }


    
    // Standard validation checks
    if (party.status !== "waiting") {
      return next(new AppError("Game has already started or finished", 400));
    }
    
    const isAlreadyMember = party.participants.some(p => p.userId === userId);
    if (isAlreadyMember) {
      return res.status(200).json({
        status: "success",
        message: "You are already in this party",
        data: { roomCode: party.roomCode }
      });
    }
    
    if (party.participants.length >= MAX_PARTICIPANTS) {
      return next(new AppError("Party is full", 400));
    }

    await prisma.$transaction([
        prisma.partyParticipant.create({
            data: {
                partyRoomCode: roomCode,
                userId: userId,
                isHost: false
            }
        }),
        prisma.userProfile.update({
            where: { userId: userId },
            data: { status: 'inParty' }
        })
    ]);

    res.status(200).json({
      status: "success",
      message: "Joined successfully",
      data: { roomCode: party.roomCode, name: party.name }
    });

  } catch (error) {
    next(error);
  }
};

// ============================================================
// 3. GET PARTY DETAILS (Lobby Fetch)
// ============================================================
export const getPartyDetails = async (req, res, next) => {
  try {
    const { roomCode } = req.params;

    const party = await prisma.party.findUnique({
      where: { roomCode },
      include: {
        quizPack: { select: { id: true, title: true, coverUrl: true, category: true } },
        participants: {
          select: {
            userId: true, isHost: true, joinedAt: true,
            user: {
              select: {
                username: true,
                equippedAccessory: { select: { framePhoto: true, fontType: true, fontColor: true } },
                userProfile: { select: { displayName: true, avatarUrl: true } }
              }
            }
          },
          orderBy: [{ isHost: 'desc' }, { joinedAt: 'asc' }]
        }
      }
    });

    if (!party) return next(new AppError("Party not found", 404));

    // ✅ FIX 3.1: Merge DB data with Real-Time RAM State
    const ramState = getPartyState(roomCode);

    const players = party.participants.map(p => ({
      userId: p.userId,
      username: p.user.username,
      displayName: p.user.userProfile?.displayName,
      avatarUrl: p.user.userProfile?.avatarUrl,
      framePhoto: p.user.equippedAccessory?.framePhoto,
      fontType: p.user.equippedAccessory?.fontType,
      fontColor: p.user.equippedAccessory?.fontColor,
      isHost: p.isHost,
      // Default to false if not found in RAM
      isReady: ramState[p.userId] || false
    }));

    res.status(200).json({
      status: "success",
      data: { 
        roomCode: party.roomCode,
        name: party.name,
        gameType: party.gameType,
        status: party.status,
        quizPack: party.quizPack,
        players
      }
    });

  } catch (error) {
    next(error);
  }
};

// ============================================================
// 4. LEAVE PARTY (Fixed 4.x)
// ============================================================
export const leaveParty = async (req, res, next) => {
  try {
    const { roomCode } = req.body;
    const userId = req.user.id;
    const io = req.app.get('io');

    const result = await prisma.$transaction(async (tx) => {
        // 1. Fetch Participant AND User (to get username safely)
        const participant = await tx.partyParticipant.findUnique({
             where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } },
             include: { user: { select: { username: true } } } 
        });

        if (!participant) return { action: 'ALREADY_LEFT' };

        const wasHost = participant.isHost;
        const username = participant.user.username; 

        // 2. Delete Participant
        await tx.partyParticipant.delete({
            where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } }
        });

        await tx.userProfile.update({
            where: { userId: userId },
            data: { status: 'online' } 
        });

        // 3. Clean RAM (Using ID because our store uses IDs)
        removeUserFromPartyState(roomCode, userId);

        // 4. Handle remaining players
        const remainingPlayers = await tx.partyParticipant.findMany({
            where: { partyRoomCode: roomCode },
            include: { user: true },
            orderBy: { joinedAt: 'asc' }
        });

        if (remainingPlayers.length === 0) {
            const party = await tx.party.findUnique({ where: { roomCode } });
            if (party && party.status === 'waiting') {
                await tx.party.delete({ where: { roomCode } });
                clearPartyState(roomCode);
                // Return the captured username
                return { action: 'PARTY_DELETED', username: username };
            }
            return { action: 'LEFT', username: username };
        } 
        
        if (wasHost) {
            const newHost = remainingPlayers[0];
            await tx.partyParticipant.update({
                where: { userId_partyRoomCode: { userId: newHost.userId, partyRoomCode: roomCode } },
                data: { isHost: true }
            });
            return { 
                action: 'HOST_TRANSFER', 
                username: username,
                newHostUsername: newHost.user.username 
            };
        }

        return { action: 'LEFT', username: username };
    });

    if (result.action === 'ALREADY_LEFT') {
        return res.status(200).json({ message: "Already left" });
    }

    // 5. Emit Event (Now 'result.username' is guaranteed to be defined)
    io.to(roomCode).emit("party_update", { 
        type: "PLAYER_LEFT",
        username: result.username 
    });

    if (result.action === 'HOST_TRANSFER') {
        io.to(roomCode).emit("party_update", { 
            type: "HOST_PROMOTED",
            payload: { username: result.newHostUsername }
        });
    }

    res.status(200).json({ status: "success", message: "Left party" });

  } catch (error) {
    next(error);
  }
};

// ============================================================
// 5. START GAME (Fixed 5.x)
// ============================================================
export const startGame = async (req, res, next) => {
    try {
        const { roomCode } = req.body;
        const userId = req.user.id;
        const io = req.app.get('io'); 

        const participant = await prisma.partyParticipant.findUnique({
            where: { userId_partyRoomCode: { userId, partyRoomCode: roomCode } },
            include: { party: true }
        });

        if (!participant?.isHost) {
            return next(new AppError("Only the Host can start the game", 403));
        }

        const party = participant.party;

        //  Status Validation
        if (party.status !== 'waiting') {
            return next(new AppError("Game has already started", 400));
        }

        //  Verify All Players are Ready
        const allParticipants = await prisma.partyParticipant.findMany({
            where: { partyRoomCode: roomCode },
            include: { user: { select: { username: true } } }
        });

        const ramState = getPartyState(roomCode);
        
        // Filter out the Host (Host doesn't need to click ready, they click Start)
        // OR check everyone including host depending on your UX. 
        // Logic: Everyone must be true.
        const unreadyPlayers = allParticipants.filter(p => {
             // If I am the host, I am implicitly ready by clicking start
             if (p.isHost) return false;
             return ramState[p.userId] !== true;
        });

        if (unreadyPlayers.length > 0) {
            return next(new AppError("Not all players are ready!", 400));
        }

        // Atomic Start
        await prisma.$transaction(async (tx) => {
            await tx.party.update({
                where: { roomCode },
                data: { status: 'inGame' }
            });
            
            await tx.userProfile.updateMany({
                where: { userId: { in: allParticipants.map(p => p.userId) } },
                data: { status: 'inGame' }
            });

            if (party.gameType === 'Quiz' && party.quizPackId) {
                await tx.quizPack.update({
                    where: { id: party.quizPackId },
                    data: { playCount: { increment: 1 } }
                });
            }
        });

        //  Clear RAM (No longer needed for a playing game)
        clearPartyState(roomCode);

        io.to(roomCode).emit("party_update", {
            type: "GAME_START",
            gameType: party.gameType.toLowerCase(),
            roomCode: roomCode
        });

        res.status(200).json({ status: "success", message: "Game started" });

    } catch (error) {
        next(error);
    }
};

// ============================================================
// 6. KICK PLAYER (Fixed 6.x)
// ============================================================
export const kickPlayer = async (req, res, next) => {
  try {
    const { roomCode, targetUsername } = req.body;
    const requesterId = req.user.id;
    const io = req.app.get('io'); 

    const requester = await prisma.partyParticipant.findUnique({
      where: { userId_partyRoomCode: { userId: requesterId, partyRoomCode: roomCode } }
    });

    if (!requester?.isHost) {
      return next(new AppError("Only the Host can kick players", 403));
    }

    const targetUser = await prisma.user.findUnique({ where: { username: targetUsername } });
    if (!targetUser) return next(new AppError("User not found", 404));

    if (targetUser.id === requesterId) {
        return next(new AppError("You cannot kick yourself", 400));
    }

    //  Verify Target is actually in the party
    const targetParticipant = await prisma.partyParticipant.findUnique({
        where: { userId_partyRoomCode: { userId: targetUser.id, partyRoomCode: roomCode } }
    });

    if (!targetParticipant) {
        return next(new AppError("Player is not in this party", 404));
    }

    await prisma.$transaction([
      prisma.partyParticipant.delete({
        where: { userId_partyRoomCode: { userId: targetUser.id, partyRoomCode: roomCode } }
      }),
      prisma.userProfile.update({
        where: { userId: targetUser.id },
        data: { status: 'online' }
      })
    ]);

    //  Clean RAM for kicked user
    removeUserFromPartyState(roomCode, targetUsername);

    io.to(roomCode).emit("party_update", {
      type: "PLAYER_KICKED",
      username: targetUsername
    });

    io.to(targetUsername).emit("force_leave_party", { roomCode }); 

    res.status(200).json({ status: "success", message: `Kicked ${targetUsername}` });

  } catch (error) {
    next(error);
  }
};

// ============================================================
// 7. PROMOTE HOST (Fixed 7.x)
// ============================================================
export const promoteHost = async (req, res, next) => {
  try {
    const { roomCode, targetUsername } = req.body;
    const requesterId = req.user.id;
    const io = req.app.get('io'); 

    const requester = await prisma.partyParticipant.findUnique({
      where: { userId_partyRoomCode: { userId: requesterId, partyRoomCode: roomCode } }
    });

    if (!requester?.isHost) {
      return next(new AppError("Only the Host can promote players", 403));
    }

    const targetUser = await prisma.user.findUnique({ where: { username: targetUsername } });
    if (!targetUser) return next(new AppError("User not found", 404));

    if (targetUser.id === requesterId) {
        return next(new AppError("You are already the host", 400));
    }

    //  Verify Target is Participant
    const targetParticipant = await prisma.partyParticipant.findUnique({
        where: { userId_partyRoomCode: { userId: targetUser.id, partyRoomCode: roomCode } }
    });
    
    if (!targetParticipant) {
        return next(new AppError("Target player is not in the party", 400));
    }

    //  Atomic Swap
    // If a disconnect race happens here, the transaction ensures
    // we don't end up with 2 hosts or 0 hosts.
    await prisma.$transaction([
      prisma.partyParticipant.update({
        where: { userId_partyRoomCode: { userId: requesterId, partyRoomCode: roomCode } },
        data: { isHost: false }
      }),
      prisma.partyParticipant.update({
        where: { userId_partyRoomCode: { userId: targetUser.id, partyRoomCode: roomCode } },
        data: { isHost: true }
      }),
      prisma.party.update({
        where: { roomCode },
        data: { creatorId: targetUser.id }
      })
    ]);

    io.to(roomCode).emit("party_update", {
        type: "HOST_PROMOTED",
        payload: { username: targetUsername }
    });

    res.status(200).json({ status: "success", message: `Promoted ${targetUsername}` });

  } catch (error) {
    next(error);
  }s
};

// ============================================================
// 8. GET ACTIVE PARTIES (Public Lobby Browser)
// ============================================================
export const getActiveParties = async (req, res, next) => {
  try {
    const parties = await prisma.party.findMany({
      where: {
        status: "waiting",
        type: "public",
      },
      take: 20,
      orderBy: { creationDate: "desc" },
      include: {
        creator: {
          select: {
            username: true,
            userProfile: { select: { avatarUrl: true } }
          }
        },
        _count: {
          select: { participants: true }
        },
        quizPack: {
          select: { title: true, category: true, coverUrl: true }
        }
      }
    });

    const formattedParties = parties.map(p => ({
      id: p.roomCode,
      roomCode: p.roomCode,
      name: p.name,
      gameType: p.gameType,
      host: p.creator.username,
      hostAvatar: p.creator.userProfile?.avatarUrl,
      players: p._count.participants,
      maxPlayers: 8, 
      title: p.quizPack?.title || p.name,
      category: p.quizPack?.category || "Arcade",
      image: p.quizPack?.coverUrl || null,
      createdAt: p.creationDate 
    }));

    res.status(200).json({
      status: "success",
      results: formattedParties.length,
      data: formattedParties
    });

  } catch (error) {
    console.error("Active Parties Error:", error);
    next(error);
  }
};

// ============================================================
// 9. GET PARTY HISTORY (User's Past Games)
// ============================================================
export const getPartyHistory = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const history = await prisma.partyParticipant.findMany({
      where: {
        userId: userId,
        party: { status: 'finished' }
      },
      take: 50,
      orderBy: { joinedAt: 'desc' },
      include: {
        party: {
          select: {
            roomCode: true,
            name: true,
            gameType: true,
            creationDate: true,
            creator: { select: { username: true } }
          }
        }
      }
    });

    const formattedHistory = history.map(record => ({
      id: record.party.roomCode,
      name: record.party.name,
      gameType: record.party.gameType,
      date: record.party.creationDate,
      host: record.party.creator.username,
      myScore: record.score,
      isHost: record.isHost
    }));

    res.status(200).json({ status: 'success', data: formattedHistory });

  } catch (error) {
    next(error);
  }
};

// ============================================================
// 10. INVITE FRIEND (Fixed 9.1 & 9.2)
// ============================================================
export const inviteFriend = async (req, res, next) => {
  try {
    const { friendUsername, roomCode } = req.body;
    const senderId = req.user.id;
    const MAX_PARTICIPANTS = 8; // Define constant locally or import it

    // 1. Find Party & Check Capacity
    const party = await prisma.party.findUnique({
      where: { roomCode },
      include: { participants: true }
    });

    if (!party) return res.status(404).json({ message: "Party not found" });

    //  Capacity Check
    if (party.participants.length >= MAX_PARTICIPANTS) {
        return res.status(400).json({ message: "Party is full. Cannot invite more players." });
    }

    // 2. Permission Check
    const isCreator = party.creatorId === senderId;
    const isParticipant = party.participants.some(p => p.userId === senderId);

    if (!isCreator && !isParticipant) {
      return res.status(403).json({ message: "You must join the party to invite friends." });
    }

    // 3. Find Friend
    const friend = await prisma.user.findUnique({
      where: { username: friendUsername },
      select: { id: true, username: true }
    });

    if (!friend) return res.status(404).json({ message: "User not found" });

    // 4. Check for Existing Pending Invite (Anti-Spam)
    let notification = await prisma.notification.findFirst({
        where: {
            targetId: friend.id,
            causerId: senderId,
            partyRoomCode: party.roomCode, // or id, depending on your schema. Assuming FK is roomCode based on your previous code
            // If FK is ID: relatedPartyId: party.id (Ensure your schema matches!)
            type: "InviteToParty",
            status: "pending"
        },
        include: {
            relatedParty: { select: { name: true, gameType: true } }
        }
    });

    //  Idempotent Invite
    // If notification doesn't exist, create it.
    // If it DOES exist, skip creation and just resend socket event.
    if (!notification) {
          notification = await prisma.notification.create({
          data: {
            type: "InviteToParty",
            content: "invited you to play",
            status: "pending",
            targetUser: { connect: { id: friend.id } },
            causerUser: { connect: { id: senderId } },
            // Use ID for safety, or roomCode if your schema.prisma says @relation(fields: [partyRoomCode])
            relatedParty: { connect: { roomCode: roomCode } } 
          },
          include: {
              causerUser: { select: { username: true } },
              relatedParty: { select: { name: true, gameType: true } }
          }
        });
    }

    // 5. Emit Socket Event (Always emit, so user sees it even if they missed the first one)
    const io = req.app.get('io');
    if (io) {
        io.to(friend.username).emit("receive_game_invite", {
            inviteId: notification.id,
            sender: req.user.username,
            roomCode: roomCode,
            partyName: notification.relatedParty.name,
            gameType: notification.relatedParty.gameType,
            timestamp: new Date()
        });
    }

    res.status(200).json({ status: "success", message: "Invite sent" });

  } catch (error) {
    next(error);
  }
};