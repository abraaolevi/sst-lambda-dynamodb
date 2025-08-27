# SST Lambda + DynamoDB API

A simple, production-ready serverless API built with [SST v3](https://sst.dev/), AWS Lambda, and DynamoDB using a pure Lambda approach (no frameworks like Hono).

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate credentials
- AWS account with permissions for Lambda, DynamoDB, and IAM

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start local development:**

   ```bash
   npm run dev
   ```

3. **Deploy to AWS:**
   ```bash
   npm run deploy
   ```

## 📡 API Endpoints

All endpoints return JSON responses with the following structure:

```typescript
{
  "success": boolean,
  "data"?: any,        // Present on successful requests
  "error"?: string,    // Present on failed requests
  "details"?: any      // Additional error details (e.g., validation errors)
}
```

### Available Endpoints

| Method   | Path          | Description       | Request Body      | Response                                                    |
| -------- | ------------- | ----------------- | ----------------- | ----------------------------------------------------------- |
| `GET`    | `/health`     | Health check      | None              | `{ status: "healthy", timestamp: string, version: string }` |
| `GET`    | `/items`      | List all items    | None              | `{ items: Item[], count: number }`                          |
| `GET`    | `/items/{id}` | Get specific item | None              | `{ item: Item }`                                            |
| `POST`   | `/items`      | Create new item   | `CreateItemInput` | `{ item: Item }`                                            |
| `DELETE` | `/items/{id}` | Delete item       | None              | `{ message: string, id: string }`                           |

### Data Models

#### Item

```typescript
interface Item {
  id: string; // UUID v4
  name: string; // 1-100 characters
  description?: string; // Optional, max 500 characters
  tags?: string[]; // Optional array, max 10 tags
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}
```

#### CreateItemInput

```typescript
interface CreateItemInput {
  name: string; // Required, 1-100 characters
  description?: string; // Optional, max 500 characters
  tags?: string[]; // Optional, max 10 tags
}
```

## 🧪 Testing the API

### Using cURL

1. **Health Check:**

   ```bash
   curl https://your-function-url/health
   ```

2. **Create an Item:**

   ```bash
   curl -X POST https://your-function-url/items \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test Item",
       "description": "A test item for demonstration",
       "tags": ["test", "demo"]
     }'
   ```

3. **List All Items:**

   ```bash
   curl https://your-function-url/items
   ```

4. **Get Specific Item:**

   ```bash
   curl https://your-function-url/items/{item-id}
   ```

5. **Delete Item:**
   ```bash
   curl -X DELETE https://your-function-url/items/{item-id}
   ```

### Response Examples

**Successful Item Creation:**

```json
{
  "success": true,
  "data": {
    "item": {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "Test Item",
      "description": "A test item for demonstration",
      "tags": ["test", "demo"],
      "createdAt": "2025-08-26T10:30:00.000Z",
      "updatedAt": "2025-08-26T10:30:00.000Z"
    }
  }
}
```

**Validation Error:**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "code": "too_small",
      "minimum": 1,
      "type": "string",
      "inclusive": true,
      "message": "Name is required",
      "path": ["name"]
    }
  ]
}
```

## 🔧 Development

### Available Scripts

```bash
# Local development with hot reload
npm run dev

# Deploy to AWS
npm run deploy

# Remove all AWS resources
npm run remove

# Type checking
npm run typecheck

# Build TypeScript
npm run build
```

### Local Development

When running `npm run dev`, SST will:

- Start a local development environment
- Deploy your infrastructure to AWS
- Enable live Lambda development with hot reload
- Provide the Function URL for testing

### Environment Variables

The Lambda function automatically receives these environment variables:

- `TABLE_NAME`: DynamoDB table name
- `AWS_REGION`: AWS region

## 🚀 Deployment

### Development

```bash
npm run dev
```

### Production

```bash
npm run deploy --stage production
```

### Cleanup

```bash
npm run remove
```

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Function URL  │───▶│  Lambda Function │───▶│   DynamoDB      │
│   (HTTPS)       │    │  (Pure Lambda)   │    │   Table         │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### Key Components

- **AWS Lambda**: Pure Lambda function with Function URL (no API Gateway)
- **DynamoDB**: NoSQL database for storing items (defined in sst.config.ts)
- **Zod**: Runtime validation and TypeScript type inference
- **TypeScript**: Full type safety throughout the application
- **SST v3**: Infrastructure as Code and local development

## 📁 Project Structure

```
sst/
├── sst.config.ts                    # SST infrastructure + DynamoDB table definition
├── package.json                     # Single package.json with all dependencies
├── tsconfig.json                    # Single TypeScript configuration
├── src/                             # All Lambda source code
│   ├── api.ts                      # Main Lambda handler
│   └── lib/
│       ├── db.ts                   # DynamoDB operations
│       ├── schemas.ts              # Zod validation schemas
│       ├── types.ts                # TypeScript type definitions
│       └── responses.ts            # HTTP response helpers
├── README.md                       # This file
└── .gitignore
```
