/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "sst",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
    };
  },
  async run() {
    // DynamoDB table for storing items
    const itemsTable = new sst.aws.Dynamo("ItemsTable", {
      fields: {
        id: "string", // Partition key only
      },
      primaryIndex: { 
        hashKey: "id"
      },
    });

    // Lambda function with Function URL
    const api = new sst.aws.Function("Api", {
      handler: "src/api.handler",
      url: true,  // Enable Function URL
      environment: {
        TABLE_NAME: itemsTable.name,
      },
      permissions: [
        {
          actions: [
            "dynamodb:GetItem", 
            "dynamodb:PutItem", 
            "dynamodb:Scan", 
            "dynamodb:DeleteItem",
            "dynamodb:Query"
          ],
          resources: [itemsTable.arn],
        },
      ],
    });

    return {
      api: api.url,
      table: itemsTable.name,
    };
  },
});
