/**
 * ============================================================================
 * TOKEN VERIFICATION MIDDLEWARE
 * ============================================================================
 * 
 * PURPOSE:
 * Authentication middleware that verifies JWT access tokens from cookies.
 * Protects routes by ensuring only authenticated users can access them.
 * 
 * IMPORTANCE:
 * - Core security mechanism for protected routes
 * - Validates user identity on every protected request
 * - Prevents unauthorized access to sensitive endpoints
 * - Attaches user information to request for downstream use
 * - Handles token expiration and tampering detection
 * 
 * KEY FEATURES:
 * - Extracts token from HTTP-only cookie (XSS protection)
 * - Verifies token signature and expiration
 * - Attaches decoded user data to request object
 * - Returns appropriate error codes (401 vs 403)
 * - Works seamlessly with JWT refresh token flow
 * 
 * USAGE:
 * Apply to routes that require authentication:
 * router.get('/protected', verifyToken, controller)
 * ============================================================================
 */

import jwt from 'jsonwebtoken';
import AppError from '#src/utils/appError.js';

export const verifyToken = (req, res, next) => {
  try {
    // Step 1: Extract access token from HTTP-only cookie
    // Token is stored in cookie (not localStorage) for security
    // This prevents XSS attacks from stealing the token
    const token = req.cookies.accessToken;

    // Step 2: Check if token exists
    // If no token is present, user is not logged in
    // Return 401 Unauthorized status
    if (!token) {
      return next(new AppError('You are not logged in. Please log in.', 401));
    }

    // Step 3: Verify token signature and expiration
    // jwt.verify() checks:
    // - Token signature matches (not tampered with)
    // - Token hasn't expired (15 minutes for access token)
    // - Token was signed with the correct secret
    // If verification fails, it throws an error caught below
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // Step 4: Attach decoded user info to request object
    // The decoded object contains: { id, role, iat, exp }
    // Now any subsequent middleware/controller can access:
    // - req.user.id (user's database ID)
    // - req.user.role (PLAYER, ADMIN, etc.)
    req.user = decoded;

    // Pass control to next middleware/route handler
    next();
  } catch (error) {
    // Catch any JWT verification errors:
    // - TokenExpiredError: Token is expired (need to refresh)
    // - JsonWebTokenError: Token is invalid/tampered
    // - NotBeforeError: Token used before valid time
    // Return 403 Forbidden (different from 401 to indicate invalid credentials)
    return next(new AppError('Invalid or expired token', 403));
  }
};