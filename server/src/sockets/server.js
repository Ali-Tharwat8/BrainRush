import { socketAuthMiddleware } from '#src/sockets/middleware.js';
import { registerChatHandlers } from '#src/sockets/chatHandler.js';
import { registerPartyHandlers } from '#src/sockets/partyHandler.js';
import { registerGameDispatcher } from '#src/sockets/games/gameDispatcher.js';
import { handleDisconnect, handleConnection } from '#src/sockets/socketManager.js';

export const initializeSocket = (io) => {
  // ============================================================
  // 1. AUTHENTICATION MIDDLEWARE
  // ============================================================
  io.use(socketAuthMiddleware);

  // ============================================================
  // 2. CONNECTION HANDLER
  // ============================================================
  io.on('connection', async (socket) => {
    
    await handleConnection(io, socket);

    // ============================================================
    // 3. REGISTER EVENT HANDLERS
    // ============================================================
    registerChatHandlers(io, socket);
    registerPartyHandlers(io, socket);
    registerGameDispatcher(io, socket);

    // ============================================================
    // 4. DISCONNECTION HANDLER
    // ============================================================
    socket.on('disconnect', async () => {
      await handleDisconnect(io, socket);
    });
  });
};