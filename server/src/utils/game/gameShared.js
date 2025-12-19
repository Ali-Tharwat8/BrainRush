/**
 * ============================================================
 * 🛠️ SHARED GAME UTILITIES (FINAL ROBUST VERSION)
 * ============================================================
 * Handles Game Finish, Rewards, Migration, and Cleanup.
 * * CRITICAL FIXES:
 * 1. Concurrency Locks: Uses 'finishing' state to prevent double-runs.
 * 2. Smart Migration: Only migrates ACTIVE players.
 * 3. Fair Rewards: Rewards everyone (even if they just left), or strictly active depending on policy.
 * (Here we reward based on the snapshot of the leaderboard).
 * ============================================================
 */

import prisma from '#src/config/prisma.js';
import { calculateRewards } from '#src/utils/game/gameRewards.js';

const generateRoomCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

/**
 * 🏆 FINISH GAME ROUTINE
 */
/**
 * ═══════════════════════════════════════════════════════════════════════════
 * FINISH GAME - DISTRIBUTES REWARDS & MIGRATES SQUAD
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * PURPOSE:
 * Handles end-of-game cleanup: calculates rewards, updates database stats,
 * distributes coins, and creates next lobby for continuous play.
 * 
 * IMPORTANCE:
 * - REWARDS: Distributes coins to winners based on leaderboard ranking
 * - PERSISTENCE: Saves scores to database for player progression
 * - MIGRATION: Auto-creates next lobby so squad stays together
 * - CONCURRENCY: Prevents double-execution with status locking
 * 
 * CRITICAL FIX:
 * Score updates must use exact field names from Prisma schema:
 * - 'hungScore' for HungMan game type
 * - 'questionScore' for Quiz game type
 * ═══════════════════════════════════════════════════════════════════════════
 */

export async function finishGame(io, roomCode, gameState) {
  if (!gameState) return;

  // 🔒 FIX 1: Concurrency Guard
  if (gameState.status === 'finished') return;

  // Set Lock
  gameState.status = 'finished';
  console.log(`🏁 Finishing Game: ${roomCode}`);

  // 🔒 FIX 2: Leaderboard Snapshot
  const playersSnapshot = { ...gameState.players }; 

  // 1. Sort Leaderboard
  const sortedPlayers = Object.entries(playersSnapshot)
    .map(([username, data]) => ({ username, ...data }))
    .sort((a, b) => b.score - a.score);

  // 2. Calculate Rewards
  const rewardsList = calculateRewards(sortedPlayers);

  // 3. Attach Rewards
  const leaderboardWithRewards = sortedPlayers.map((p, index) => ({
      ...p,
      reward: rewardsList[index] || 0
  }));

  try {
      // ====================================================
      // 🟢 MOVED UP: PREPARE NEXT ROUND (So we have the code)
      // ====================================================
      let nextRoomCode = null;
      
      if (gameState.partyConfig) {
          const activePlayers = Object.values(gameState.players);
          
          if (activePlayers.length > 0) {
            nextRoomCode = generateRoomCode(); // 👈 Generate it HERE
            
            try {
              // Create the new party immediately
              await prisma.party.create({
                data: {
                    roomCode: nextRoomCode,
                    name: gameState.partyConfig.name,
                    gameType: gameState.partyConfig.gameType,
                    type: gameState.partyConfig.type,
                    status: "waiting",
                    creatorId: gameState.partyConfig.creatorId,
                    quizPackId: gameState.partyConfig.quizPackId,
                    
                    participants: {
                        create: activePlayers.map(p => ({
                            userId: p.id,
                            isHost: p.id === gameState.partyConfig.creatorId
                        }))
                    }
                }
              });
              console.log(`🔄 Migrated Active Squad (${activePlayers.length}) to ${nextRoomCode}`);
            } catch (e) {
                console.error("Migration Failed:", e);
                nextRoomCode = null; // If creation fails, don't set status to inParty
            }
          }
      }

      // ====================================================
      // 4. DATABASE UPDATES (Parallel Execution)
      // ====================================================
      const dbPromises = [];

      // A. Close the OLD Party
      dbPromises.push(
          prisma.party.update({
              where: { roomCode },
              data: { status: 'finished' }
          })
      );

      // B. Update Users (Coins, Score, Status)
      const playerUpdates = leaderboardWithRewards.map(async (p) => {
          if (!p.id) return;

          // 1. Save Session Score
          await prisma.partyParticipant.update({
              where: { userId_partyRoomCode: { userId: p.id, partyRoomCode: roomCode } },
              data: { score: p.score || 0 }
          }).catch(e => console.error(`Score Save Error:`, e.message));

          // 2. UPDATE PROFILE (Coins + Scores + STATUS)
          const profileUpdateData = {};
          const gameType = gameState.partyConfig?.gameType;

          if (p.reward > 0) profileUpdateData.coins = { increment: p.reward };
          
          if (p.score > 0) {
              if (gameType === 'Quiz') profileUpdateData.questionScore = { increment: p.score };
              else if (gameType === 'HungMan') profileUpdateData.hungScore = { increment: p.score };
          }

          // 3. SET STATUS (Now nextRoomCode is defined!)
          // 🔒 FIX: Ensure your Prisma Enum matches 'inParty' exactly (or 'IN_PARTY')
          profileUpdateData.status = nextRoomCode ? 'inParty' : 'online';

          await prisma.userProfile.update({
              where: { userId: p.id },
              data: profileUpdateData
          }).catch(e => console.error(`❌ Profile/Status Update Error:`, e.message));
      });

      dbPromises.push(...playerUpdates);

      await Promise.all(dbPromises);
      console.log("✅ DB Updates Completed");

      // 6. Broadcast Final Results
      io.to(roomCode).emit("game_state_update", {
        status: "finished",
        leaderboard: leaderboardWithRewards,
        nextRoomCode: nextRoomCode
      });

  } catch (err) {
      console.error("🔥 Critical Error in finishGame:", err);
  }
}

/**
 * 🧹 CLEANUP GAME
 * Runs when a socket disconnects.
 */
export async function cleanupGame(io, socket, roomCode, gameStates, emitUpdateCallback) {
  const state = gameStates[roomCode];
  if (!state) return;

  const username = socket.user.username;
  const userId = socket.user.id; 

  // 1. Remove Player from RAM
  if (state.players[username]) {
    delete state.players[username];
    console.log(`👋 ${username} left game ${roomCode}`);
  }

  // 2. FORCE STATUS RESET (Safety Net)
  try {
      await prisma.userProfile.update({
          where: { userId: userId },
          data: { status: 'online' }
      });
  } catch(e) {}

  // 3. Check if Room is Empty
  if (Object.keys(state.players).length === 0) {
    console.log(`🧹 Game ${roomCode} empty. Cleaning up...`);
    
    // 🔒 FIX 5: Don't delete party if it's currently finishing naturally
    if (state.status === 'finishing' || state.status === 'finished') {
        // Just clear RAM, don't touch DB (finishGame handles DB)
        if (state.timerRef) clearTimeout(state.timerRef);
        delete gameStates[roomCode];
        return;
    }

    // Abort Logic (Game Abandoned)
    if (state.timerRef) clearTimeout(state.timerRef);
    delete gameStates[roomCode];

    try {
        await prisma.party.update({ 
            where: { roomCode },
            data: { status: 'finished' } // Mark finished instead of delete to keep history
        });
        console.log(`🏁 Force-closed abandoned party: ${roomCode}`);
    } catch (e) { console.error("DB Cleanup Error:", e); }

  } else {
    // 4. HOST TRANSFER LOGIC
    // Only strictly necessary if the game logic requires a host input.
    if (state.partyConfig && state.partyConfig.creatorId === userId) {
        
        const remainingUsernames = Object.keys(state.players);
        const newHostUsername = remainingUsernames[0]; 
        const newHost = state.players[newHostUsername];

        if (newHost && newHost.id) {
            state.partyConfig.creatorId = newHost.id; // Update RAM for migration logic

            // Update DB in background
            prisma.partyParticipant.update({
                where: { userId_partyRoomCode: { userId: newHost.id, partyRoomCode: roomCode } },
                data: { isHost: true }
            }).catch(e => {});
            
            prisma.party.update({
                where: { roomCode },
                data: { creatorId: newHost.id }
            }).catch(e => {});
        }
    }

    // 5. Notify remaining players
    if (emitUpdateCallback) emitUpdateCallback(io, roomCode);
  }
}