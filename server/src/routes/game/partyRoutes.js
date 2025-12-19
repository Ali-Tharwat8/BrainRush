/**
 * ============================================================================
 * PARTY (GAME LOBBY) ROUTES
 * ============================================================================
 * 
 * PURPOSE:
 * Manages all routing for multiplayer game lobby functionality. Handles
 * party creation, joining, player management, and host administrative actions.
 * 
 * IMPORTANCE:
 * - Central routing for multiplayer game coordination
 * - Enforces authentication for all party operations
 * - Separates host-only actions from general player actions
 * - Provides endpoints for party discovery and history
 * 
 * KEY FEATURES:
 * - All routes require authentication (verifyToken middleware)
 * - Host management routes for administrative control
 * - Public party browsing for discovering active games
 * - Player history tracking for past games
 * - Friend invitation system integration
 * ============================================================================
 */

import { Router } from 'express';
import { 
    createParty, 
    joinParty, 
    getPartyDetails, 
    leaveParty, 
    kickPlayer,
    promoteHost,
    getActiveParties,
    getPartyHistory,
    inviteFriend,
    startGame
} from '#src/controllers/game/partyController.js';
import { verifyToken } from '#src/middleware/verifyToken.js';

const router = Router();

// ============================================================================
// GLOBAL MIDDLEWARE
// ============================================================================
// Apply authentication to ALL party routes
// All party actions require a valid user token
router.use(verifyToken);

// ============================================================================
// PARTY DISCOVERY & HISTORY ROUTES
// ============================================================================

// Get list of active public parties available to join
// Returns: Array of parties in "waiting" status with participant counts
router.get('/active', getActiveParties);

// Get current user's party history
// Returns: Array of finished games the user participated in
router.get('/history', getPartyHistory);

// ============================================================================
// CORE PARTY OPERATIONS
// ============================================================================

// Create a new party (becomes host automatically)
// Body: { name, gameType, type, quizPackId? }
router.post('/create', createParty);

// Join an existing party by room code
// Body: { roomCode }
router.post('/join', joinParty);

// Leave current party (triggers host transfer if host leaves)
// Body: { roomCode }
router.post('/leave', leaveParty);

// Get detailed party information including all players
// :roomCode - The unique identifier for the party
// Returns: Party details with player list, status, and visual customizations
router.get('/:roomCode', getPartyDetails);

// Send game invitation to a friend
// Body: { friendUsername, roomCode }
// Creates notification and emits real-time socket event
router.post('/invite', inviteFriend);

// ============================================================================
// HOST MANAGEMENT ROUTES (Host-only actions)
// ============================================================================

// Start the game (Host only)
// Body: { roomCode }
// Transitions status to 'playing', updates users to 'IN_GAME', increments play counts
router.post('/start', startGame);

// Remove a player from the party (host only)
// Body: { roomCode, targetUsername }
router.post('/kick', kickPlayer);

// Transfer host role to another player (host only)
// Body: { roomCode, targetUsername }
// Swaps host status atomically
router.post('/promote', promoteHost);

export default router;