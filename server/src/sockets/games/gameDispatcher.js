/**
 * ============================================================
 * 🎮 GAME DISPATCHER (The Central Router)
 * ============================================================
 * Purpose: 
 * 1. Single entry point for "Joining a Game".
 * 2. Prevents race conditions (Double Joins, Deleted Parties).
 * 3. Sets the 'gameRoom' context to enable disconnect safety.
 * 4. Normalizes Game Types (DB Enum -> Handler Logic).
 */

import prisma from '#src/config/prisma.js'; // Ensure correct path alias or relative path

// Import specific game engines
import { registerHangmanHandlers, joinHangmanSession } from '#src/sockets/games/hangmanHandler.js';
import { registerQuizHandlers, joinQuizSession } from '#src/sockets/games/quizHandler.js';

export const registerGameDispatcher = (io, socket) => {

  // ============================================================
  // 1. REGISTER GLOBAL LISTENERS
  // ============================================================
  // We register these once. The handlers themselves must check
  // if (socket.data.gameRoom) to ensure the player is actually playing.
  registerHangmanHandlers(io, socket);
  registerQuizHandlers(io, socket);

  // ============================================================
  // 2. CENTRAL JOIN LOGIC (The Gatekeeper)
  // ============================================================
  socket.on("join_game_session", async (roomCode) => {
    try {
      const userId = socket.user.id;

      // 🔒 GUARD 1: Prevent Multiple Joins to Same Room
      // If socket is already tracked in this game room, stop.
      if (socket.data.gameRoom === roomCode) {
        console.log(`ℹ️ User ${socket.user.username} already in game ${roomCode}`);
        return; 
      }

      // 🔒 GUARD 2: Cleanup Previous Context
      // If user was somehow in a different game room, force leave it first.
      if (socket.data.gameRoom && socket.data.gameRoom !== roomCode) {
         console.warn(`⚠️ Switching Game Context: ${socket.data.gameRoom} -> ${roomCode}`);
         socket.leave(socket.data.gameRoom);
         socket.data.gameRoom = null;
      }

      // 🔒 GUARD 3: Database Verification (Race Condition Safety)
      const party = await prisma.party.findUnique({
        where: { roomCode },
        select: { gameType: true, status: true }
      });

      if (!party) {
        return socket.emit("error", { message: "Party not found or deleted" });
      }

      // Optional: Prevent joining if game status is invalid (though reconnects should be allowed)
      // if (party.status === 'finished') ...

      console.log(`🔀 Dispatching ${socket.user.username} to ${party.gameType} room: ${roomCode}`);

      // ✅ ACTION: Join Socket Room ONCE
      // We do this here so individual handlers don't have to duplicate logic.
      socket.join(roomCode);
      
      // ✅ ACTION: Set Context (Crucial for Disconnect Handler)
      // This tells partyHandler.js "I am in a game, do not delete me on disconnect"
      socket.data.gameRoom = roomCode;

      // ✅ ACTION: Normalize & Route
      // Handle casing (HungMan vs Hangman vs hangman)
      const normalizedType = party.gameType.toLowerCase();

      switch (normalizedType) {
        case "hungman": // Handle legacy/typo enum if exists
          await joinHangmanSession(io, socket, roomCode);
          break;

        case "quiz":
          await joinQuizSession(io, socket, roomCode);
          break;

        default:
          console.warn(`⚠️ Unknown Game Type: ${party.gameType}`);
          socket.emit("error", { message: "Unknown game type" });
          // Cleanup context if failed
          socket.leave(roomCode);
          socket.data.gameRoom = null;
      }

    } catch (error) {
      console.error("🔥 Dispatcher Error:", error);
      socket.emit("error", { message: "Failed to join game session" });
      
      // Safety Cleanup
      socket.leave(roomCode);
      socket.data.gameRoom = null;
    }
  });
};