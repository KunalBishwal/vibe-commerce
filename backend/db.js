import sqlite3 from "sqlite3";
import { open } from "sqlite";


const dbPromise = open({
  filename: "vibe.db",
  driver: sqlite3.Database,
});

export async function initDB() {
  const db = await dbPromise;
  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT
    );
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      qty INTEGER NOT NULL CHECK(qty > 0),
      UNIQUE(userId, productId)
    );
  `);
  return db;
}
