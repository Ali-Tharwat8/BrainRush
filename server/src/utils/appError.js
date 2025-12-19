/**
 * ═══════════════════════════════════════════════════════════════════════════
 * CUSTOM APPLICATION ERROR CLASS
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * PURPOSE:
 * Extends JavaScript's native Error class to create application-specific errors
 * with additional metadata. Allows consistent error handling across the entire
 * application with proper HTTP status codes and error categorization.
 * 
 * IMPORTANCE:
 * - CONSISTENCY: Standardizes error format across all API endpoints
 * - HTTP INTEGRATION: Maps errors to appropriate HTTP status codes
 * - ERROR CATEGORIZATION: Distinguishes client errors (4xx) from server errors (5xx)
 * - OPERATIONAL FLAG: Marks errors as "expected" vs "unexpected" for monitoring
 * 
 * USAGE EXAMPLES:
 * throw new AppError('User not found', 404);
 * throw new AppError('Invalid credentials', 401);
 * throw new AppError('Database connection failed', 500);
 * ═══════════════════════════════════════════════════════════════════════════
 */

class AppError extends Error {
  constructor(message, statusCode) {
    // Invokes native Error class with the message
    super(message);
    
    // Stores HTTP status code (404, 500, 401, etc.) for proper HTTP responses
    this.statusCode = statusCode;
    
    // Categorizes as 'fail' (4xx client error) or 'error' (5xx server error)
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    
    // Marks as operational (expected) vs programming error (unexpected bug)
    this.isOperational = true;

    // Captures stack trace from where error was thrown, not from this constructor
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;