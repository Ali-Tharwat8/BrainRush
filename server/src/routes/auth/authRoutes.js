/**
 * ============================================================================
 * AUTHENTICATION & USER ROUTES
 * ============================================================================
 * 
 * PURPOSE:
 * Central routing file that handles authentication, user profile management,
 * shop operations, quiz pack requests, and player reporting functionality.
 * 
 * IMPORTANCE:
 * - Defines API endpoints for authentication flow (signup, login, logout)
 * - Manages protected routes requiring token verification
 * - Handles password reset flow with token-based security
 * - Provides endpoints for user-related operations (profile, shop, reports)
 * 
 * KEY FEATURES:
 * - Public routes: signup, login, logout, password reset
 * - Protected routes: profile, shop, admin actions
 * - Token refresh mechanism for session management
 * - Modular controller imports for clean separation of concerns
 * ============================================================================
 */

import express from 'express';

// Authentication middleware
import { verifyToken } from '../../middleware/verifyToken.js';

// Authentication controllers
import { signup, login, logout, getMe, refreshAccessToken, forgotPassword, resetPassword } from '#src/controllers/auth/authController.js';

// Shop controllers
import { getOwnedItems } from '#src/controllers/shopConteoller.js';

// Quiz pack management controllers
import { respondToPackRequest } from '#src/controllers/GameController.js';

// Reporting system controllers
import { reportPlayer, resolveReport } from '#src/controllers/reportController.js';

// User profile controllers


const router = express.Router();

// ============================================================================
// PUBLIC AUTHENTICATION ROUTES (No token required)
// ============================================================================

// User registration endpoint
router.post('/signup', signup);

// User login endpoint - returns access/refresh tokens
router.post('/login', login);

// User logout endpoint - clears tokens and session
router.post('/logout', logout);

// ============================================================================
// PROTECTED AUTHENTICATION ROUTES (Token required)
// ============================================================================

// Get current authenticated user's data
router.get('/me', verifyToken, getMe);

// Refresh access token using refresh token
router.post('/refresh-token', refreshAccessToken);

// ============================================================================
// PASSWORD RESET FLOW (Public)
// ============================================================================

// Request password reset email (sends token to user's email)
router.post('/forgot-password', forgotPassword);

// Reset password using token from email
// :token parameter contains the reset token
router.patch('/reset-password/:token', resetPassword);

// ============================================================================
// SHOP ROUTES (Protected)
// ============================================================================

// Get user's owned accessories and items
router.get('/ownedAccessory', verifyToken, getOwnedItems);

// ============================================================================
// ADMIN ROUTES (Protected)
// ============================================================================

// Admin endpoint to approve/reject quiz pack requests
router.post('/respond-request', verifyToken, respondToPackRequest);

// ============================================================================
// REPORTING SYSTEM (Protected)
// ============================================================================

// Report a player for misconduct
router.post('/reportPlayer', verifyToken, reportPlayer);

// Resolve a player report (admin/moderator action)
router.post('/resolve', verifyToken, resolveReport);

export default router;