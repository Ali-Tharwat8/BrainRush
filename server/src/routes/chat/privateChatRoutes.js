/**
 * ============================================================================
 * PRIVATE CHAT ROUTES
 * ============================================================================
 * 
 * PURPOSE:
 * Handles routing for private messaging functionality between users.
 * All endpoints require authentication to access conversation history.
 * 
 * IMPORTANCE:
 * - Ensures only authenticated users can access chat features
 * - Provides endpoint for retrieving conversation history
 * - Enforces security through middleware token verification
 * 
 * KEY FEATURES:
 * - All routes protected by verifyToken middleware
 * - Dynamic routing with username parameter for conversation fetching
 * - Clean separation of chat logic from main routing file
 * ============================================================================
 */

import express from 'express';
import { verifyToken } from '#src/middleware/verifyToken.js';
import { getConversation } from '#src/controllers/chat/privateChatController.js';

const router = express.Router();

// ============================================================================
// CONVERSATION ROUTES (All protected)
// ============================================================================

// Get conversation history with a specific user
// :friendUsername - The username of the other person in the conversation
// Returns: Array of messages between current user and specified friend
router.get('/:friendUsername', verifyToken, getConversation);

export default router;