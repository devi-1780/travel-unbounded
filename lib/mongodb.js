import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'travel_unbounded';

if (!uri) {
  // We don't throw at import time so the app can still build without env vars set,
  // but any attempt to actually hit the DB will fail with a clear message.
  console.warn('MONGODB_URI is not set. Add it to .env.local (see .env.example).');
}

let client;
let clientPromise;

if (process.env.NODE_ENV === 'development') {
  // In dev, use a global variable so the value is preserved across module
  // reloads caused by HMR, instead of opening a new connection on every reload.
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export async function getDb() {
  const client = await clientPromise;
  return client.db(dbName);
}

export default clientPromise;
