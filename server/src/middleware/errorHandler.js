/**
 * ============================================================================
 * GLOBAL ERROR HANDLER MIDDLEWARE
 * ============================================================================
 * 
 * PURPOSE:
 * Centralized error handling middleware that catches and formats all errors
 * throughout the application. Provides consistent error responses to clients.
 * 
 * IMPORTANCE:
 * - Prevents application crashes by catching unhandled errors
 * - Provides user-friendly error messages for different error types
 * - Differentiates between operational errors and system errors
 * - Formats validation errors in a structured, readable format
 * - Logs critical system errors for debugging
 * 
 * KEY FEATURES:
 * - Handles Zod validation errors with field-specific messages
 * - Processes custom AppError instances (operational errors)
 * - Catches and logs unexpected system errors
 * - Returns appropriate HTTP status codes
 * - Prevents sensitive error details from leaking to clients
 * ============================================================================
 */

import { ZodError } from "zod";
import AppError from "#src/utils/appError.js";

const globalErrorHandler = (err, req, res, next) => {
    
    // ============================================================================
    // 1. HANDLE ZOD VALIDATION ERRORS
    // ============================================================================
    // Zod errors occur when request data doesn't match the validation schema
    // Example: Missing required field, invalid email format, password too short
    if (err instanceof ZodError) {
        const formattedErrors = {};
        
        // Extract validation issues from Zod error object
        // 'issues' is the native property in Zod v3+ that contains all validation failures
        // Fallback to empty array prevents crashes if structure changes
        const issues = err.issues || []; 

        // Transform Zod's error format into a more frontend-friendly structure
        // Creates object like: { "email": "Invalid email format", "password": "Too short" }
        issues.forEach((issue) => {
            // issue.path is an array like ['email'] or ['user', 'profile', 'age']
            // Join with dots for nested fields: 'user.profile.age'
            const path = issue.path.join('.') || 'general';
            formattedErrors[path] = issue.message;
        });

        // Return 400 Bad Request with formatted validation errors
        return res.status(400).json({
            status: "fail",
            message: "Validation Error",
            errors: formattedErrors           // Field-specific error messages
        });
    }

    // ============================================================================
    // 2. HANDLE OPERATIONAL ERRORS (AppError)
    // ============================================================================
    // Operational errors are expected errors we throw intentionally
    // Examples: "User not found", "Unauthorized access", "Invalid room code"
    // These are safe to show to users as they don't expose system internals
    if (err instanceof AppError || err.isOperational) {
        return res.status(err.statusCode).json({
            status: err.status,               // 'fail' or 'error'
            message: err.message              // User-friendly error message
        });
    }

    // ============================================================================
    // 3. HANDLE UNKNOWN SYSTEM ERRORS
    // ============================================================================
    // Unexpected errors like database crashes, null pointer exceptions, etc.
    // These should NOT expose internal details to users (security risk)
    // Log the full error for developers to debug
    console.error("🔥 SYSTEM ERROR:", err);
    
    // Return generic error message to client (don't leak internal details)
    return res.status(500).json({
        status: "error",
        message: "Something went wrong on the server."
    });
};

export default globalErrorHandler;