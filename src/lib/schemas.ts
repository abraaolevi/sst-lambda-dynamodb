import { z } from 'zod';

/**
 * Validation schema for creating new items
 */
export const CreateItemSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed').optional(),
});

/**
 * Validation schema for item ID parameters
 */
export const ItemParamsSchema = z.object({
  id: z.string().uuid('Invalid item ID format'),
});

/**
 * Validation schema for query parameters
 */
export const QueryParamsSchema = z.object({
  limit: z.coerce.number().min(1).max(100).default(20),
  cursor: z.string().optional(),
});

// Inferred TypeScript types from Zod schemas
export type CreateItemInput = z.infer<typeof CreateItemSchema>;
export type ItemParams = z.infer<typeof ItemParamsSchema>;
export type QueryParams = z.infer<typeof QueryParamsSchema>;
