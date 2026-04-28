// /api/user.js
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(client);
const TABLE = process.env.USER_TABLE || "LesothoUsers";

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.method === 'GET') {
        const userId = req.query.userId;
        const result = await docClient.send(new GetCommand({ TableName: TABLE, Key: { userId } }));
        return res.status(200).json(result.Item || {});
    }
    if (req.method === 'POST') {
        const { userId, score, blendFactor } = req.body;
        await docClient.send(new PutCommand({ TableName: TABLE, Item: { userId, score, blendFactor, updated: Date.now() } }));
        return res.status(200).json({ success: true });
    }
}