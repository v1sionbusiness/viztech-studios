/**
 * Viztech Studios — MongoDB Atlas connection for the Render backend.
 *
 * Configuration (Render → Environment):
 *   MONGODB_URI   Atlas connection string (mongodb+srv://user:pass@cluster...)
 *   MONGODB_DB    database name (default: "viztech")
 *
 * The connection is created lazily on the first request that needs the
 * database, and cached for the lifetime of the process. If MONGODB_URI is
 * not set, every database-backed endpoint answers 503 with an honest
 * message — nothing is ever simulated.
 */

import { MongoClient } from "mongodb";

const uri = (process.env.MONGODB_URI || "").trim();
const dbName = (process.env.MONGODB_DB || "viztech").trim();

let dbPromise = null;

export function databaseConfigured() {
  return Boolean(uri);
}

export function databaseName() {
  return dbName;
}

/** Resolves with { db, clients, sessions, inquiries, feedback, deliverables } collection handles. */
export function getDb() {
  if (!uri) {
    return Promise.reject(new Error("MONGODB_URI is not set on this server."));
  }
  if (!dbPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
      appName: "viztech-studios",
    });
    dbPromise = client
      .connect()
      .then(() => prepare(client.db(dbName)))
      .catch((err) => {
        dbPromise = null; // allow the next request to retry
        throw err;
      });
  }
  return dbPromise;
}

async function prepare(db) {
  const clients = db.collection("clients");
  const sessions = db.collection("sessions");
  const inquiries = db.collection("inquiries");
  const feedback = db.collection("feedback");
  const deliverables = db.collection("deliverables");
  try {
    await Promise.all([
      clients.createIndex({ id: 1 }, { unique: true }),
      clients.createIndex({ email: 1 }, { unique: true }),
      sessions.createIndex({ token_hash: 1 }, { unique: true }),
      // MongoDB deletes expired sessions automatically (TTL monitor).
      sessions.createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 }),
      inquiries.createIndex({ status: 1 }),
      inquiries.createIndex({ created_at: -1 }),
      feedback.createIndex({ client_id: 1, created_at: -1 }),
      feedback.createIndex({ status: 1 }),
      deliverables.createIndex({ client_id: 1, uploaded_at: -1 }),
      deliverables.createIndex({ project_id: 1 }),
    ]);
  } catch (err) {
    // Index setup is idempotent; a failure here should not kill the API.
    console.error("[db] index setup warning:", err?.message || err);
  }
  return { db, clients, sessions, inquiries, feedback, deliverables };
}

export async function pingDb() {
  const { db } = await getDb();
  await db.command({ ping: 1 });
}
