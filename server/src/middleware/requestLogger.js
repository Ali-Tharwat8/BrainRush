/**
 * ============================================================================
 * REQUEST LOGGER MIDDLEWARE
 * ============================================================================
 * 
 * PURPOSE:
 * Development utility that logs incoming HTTP requests to the console.
 * Helps debug API endpoints by showing request details in real-time.
 * 
 * IMPORTANCE:
 * - Aids in debugging API issues during development
 * - Shows what data is being sent to the server
 * - Helps identify content-type mismatches (JSON vs text)
 * - Provides visibility into the request/response cycle
 * 
 * KEY FEATURES:
 * - Logs HTTP method and URL endpoint
 * - Displays Content-Type header for data format verification
 * - Shows parsed request body (after express.json() middleware)
 * - Non-blocking (calls next() to continue request chain)
 * 
 * USAGE:
 * Should be placed AFTER body parsing middleware (express.json())
 * Recommended for development only (remove or conditionally enable in production)
 * ============================================================================
 */

const requestLogger = (req, res, next) => {
  // Log the HTTP method (GET, POST, etc.) and the requested URL
  // The newline (\n) adds spacing for better console readability
  console.log(`\n🔵 [${req.method}] ${req.url}`);
  
  // Log the Content-Type header to verify data format
  // This helps catch issues where frontend sends wrong format
  // Expected: 'application/json' for JSON data
  // Could be: 'text/plain', 'multipart/form-data', etc.
  console.log("Headers 'Content-Type':", req.headers['content-type']);
  
  // Log the parsed request body
  // Note: This only works AFTER express.json() middleware has parsed the body
  // If body is undefined, it means no body parsing middleware is active
  console.log("Body:", req.body); 
  
  // Call next() to pass control to the next middleware/route handler
  // Without this, the request would hang
  next();
};

export default requestLogger;