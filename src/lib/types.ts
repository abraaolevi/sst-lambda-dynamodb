import type { CreateItemInput as ZodCreateItemInput } from './schemas';

/**
 * Re-export CreateItemInput for convenience
 */
export type CreateItemInput = ZodCreateItemInput;

/**
 * Item interface representing the data structure in DynamoDB
 */
export interface Item {
  id: string;
  name: string;
  description?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * API Response interfaces
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ListItemsResponse {
  items: Item[];
  count: number;
  cursor?: string;
}

export interface CreateItemResponse {
  item: Item;
}

export interface GetItemResponse {
  item: Item;
}

export interface DeleteItemResponse {
  success: boolean;
  message: string;
}

/**
 * Lambda Function URL event types
 */
export interface FunctionUrlEventHeaders {
  [key: string]: string;
}

export interface FunctionUrlEventQueryStringParameters {
  [key: string]: string;
}

export interface FunctionUrlEvent {
  version: string;
  routeKey: string;
  rawPath: string;
  rawQueryString: string;
  headers: Record<string, string>;
  queryStringParameters?: Record<string, string>;
  requestContext: {
    accountId: string;
    apiId: string;
    domainName: string;
    domainPrefix: string;
    http: {
      method: string;
      path: string;
      protocol: string;
      sourceIp: string;
      userAgent: string;
    };
    requestId: string;
    routeKey: string;
    stage: string;
    time: string;
    timeEpoch: number;
  };
  body?: string;
  isBase64Encoded: boolean;
}

export interface FunctionUrlResult {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
  isBase64Encoded?: boolean;
}
