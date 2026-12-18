import { MongoMemoryReplSet } from 'mongodb-memory-server';

// e2e boots the whole AppModule, and .env points at the production tunnel.
// Always override MONGO_URI with a throwaway database (dotenv never overrides it).
export default async function globalSetup() {
  const mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  (globalThis as any).__E2E_MONGO__ = mongo;
  process.env.MONGO_URI = mongo.getUri('fixxer-e2e');
}
