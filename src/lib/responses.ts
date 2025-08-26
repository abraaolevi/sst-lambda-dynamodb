// Function URL result interface
interface FunctionUrlResult {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
  isBase64Encoded?: boolean;
}

/**
 * Create a standardized HTTP response
 */
export function createResponse(
  statusCode: number,
  body: any,
  headers: Record<string, string> = {}
): FunctionUrlResult {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      ...headers,
    },
    body: JSON.stringify(body),
  };
}

/**
 * Create a success response
 */
export function createSuccessResponse(data: any, statusCode: number = 200): FunctionUrlResult {
  return createResponse(statusCode, {
    success: true,
    data,
  });
}

/**
 * Create an error response
 */
export function createErrorResponse(
  message: string,
  statusCode: number = 500,
  details?: any
): FunctionUrlResult {
  return createResponse(statusCode, {
    success: false,
    error: message,
    ...(details && { details }),
  });
}

/**
 * Create a validation error response
 */
export function createValidationErrorResponse(errors: any): FunctionUrlResult {
  return createResponse(400, {
    success: false,
    error: 'Validation failed',
    details: errors,
  });
}
