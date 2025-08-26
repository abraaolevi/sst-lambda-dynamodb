import { ZodError } from 'zod';
import { 
  CreateItemSchema, 
  ItemParamsSchema 
} from './lib/schemas';
import { 
  createItem, 
  getItem, 
  listItems, 
  deleteItem, 
  itemExists 
} from './lib/db';
import { 
  createResponse, 
  createSuccessResponse, 
  createErrorResponse, 
  createValidationErrorResponse 
} from './lib/responses';
import { FunctionUrlEvent, FunctionUrlResult } from './lib/types';

/**
 * Main Lambda handler for the API
 */
export const handler = async (event: FunctionUrlEvent): Promise<FunctionUrlResult> => {
  const method = event.requestContext.http.method;
  const path = event.rawPath;
  
  console.log(`${method} ${path}`);
  
  try {
    // Handle CORS preflight requests
    if (method === 'OPTIONS') {
      return createResponse(200, { message: 'OK' });
    }
    
    // Health check endpoint
    if (method === 'GET' && path === '/health') {
      return createSuccessResponse({ 
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      });
    }
    
    // List all items
    if (method === 'GET' && path === '/items') {
      const result = await listItems();
      return createSuccessResponse(result);
    }
    
    // Get specific item
    if (method === 'GET' && path.startsWith('/items/')) {
      const id = path.split('/')[2];
      
      try {
        ItemParamsSchema.parse({ id });
      } catch (error) {
        if (error instanceof ZodError) {
          return createValidationErrorResponse(error.errors);
        }
      }
      
      const item = await getItem(id);
      if (!item) {
        return createErrorResponse('Item not found', 404);
      }
      
      return createSuccessResponse({ item });
    }
    
    // Create new item
    if (method === 'POST' && path === '/items') {
      if (!event.body) {
        return createErrorResponse('Request body is required', 400);
      }
      
      try {
        const body = JSON.parse(event.body);
        const validatedBody = CreateItemSchema.parse(body);
        
        const item = await createItem(validatedBody);
        return createSuccessResponse({ item }, 201);
        
      } catch (error) {
        if (error instanceof ZodError) {
          return createValidationErrorResponse(error.errors);
        }
        if (error instanceof SyntaxError) {
          return createErrorResponse('Invalid JSON in request body', 400);
        }
        throw error;
      }
    }
    
    // Delete item
    if (method === 'DELETE' && path.startsWith('/items/')) {
      const id = path.split('/')[2];
      
      try {
        ItemParamsSchema.parse({ id });
      } catch (error) {
        if (error instanceof ZodError) {
          return createValidationErrorResponse(error.errors);
        }
      }
      
      // Check if item exists before attempting to delete
      const exists = await itemExists(id);
      if (!exists) {
        return createErrorResponse('Item not found', 404);
      }
      
      const success = await deleteItem(id);
      if (!success) {
        return createErrorResponse('Failed to delete item', 500);
      }
      
      return createSuccessResponse({ 
        message: 'Item deleted successfully',
        id 
      });
    }
    
    // Route not found
    return createErrorResponse('Route not found', 404);
    
  } catch (error) {
    console.error('Unhandled error:', error);
    return createErrorResponse('Internal server error', 500);
  }
};
