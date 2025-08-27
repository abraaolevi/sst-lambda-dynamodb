import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  DeleteCommand,
} from '@aws-sdk/lib-dynamodb';
import type { Item, CreateItemInput } from './types';
import { randomUUID } from 'crypto';

// Initialize DynamoDB client
const client = DynamoDBDocumentClient.from(
  new DynamoDBClient({
    region: process.env.AWS_REGION || 'us-east-1',
  })
);

const TABLE_NAME = process.env.TABLE_NAME!;

/**
 * Create a new item in DynamoDB
 */
export async function createItem(input: CreateItemInput): Promise<Item> {
  const now = new Date().toISOString();
  const item: Item = {
    id: randomUUID(),
    name: input.name,
    description: input.description,
    tags: input.tags,
    createdAt: now,
    updatedAt: now,
  };

  await client.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    })
  );

  return item;
}

/**
 * Get an item by ID
 */
export async function getItem(id: string): Promise<Item | null> {
  const result = await client.send(
    new GetCommand({
      TableName: TABLE_NAME,
      Key: { id },
    })
  );

  return (result.Item as Item) || null;
}

/**
 * List all items with optional pagination
 */
export async function listItems(limit: number = 20): Promise<{ items: Item[]; count: number }> {
  const result = await client.send(
    new ScanCommand({
      TableName: TABLE_NAME,
      Limit: limit,
    })
  );

  const items = (result.Items || []) as Item[];

  return {
    items: items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    count: items.length,
  };
}

/**
 * Delete an item by ID
 */
export async function deleteItem(id: string): Promise<boolean> {
  try {
    await client.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { id },
      })
    );
    return true;
  } catch (error) {
    console.error('Error deleting item:', error);
    return false;
  }
}

/**
 * Check if an item exists
 */
export async function itemExists(id: string): Promise<boolean> {
  const item = await getItem(id);
  return item !== null;
}
