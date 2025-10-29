import { initDB } from "./db.js";
import fetch from "node-fetch";

async function seed() {
  const db = await initDB();

  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=6");
    const data = await res.json();

    const stmt = await db.prepare(
      `INSERT OR REPLACE INTO products (id, name, price, image)
       VALUES (?, ?, ?, ?)`
    );

    for (const p of data) {
      await stmt.run(p.id, p.title.slice(0, 40), p.price, p.image);
    }
    await stmt.finalize();

    console.log(`✅ Seeded ${data.length} products from FakeStoreAPI`);
  } catch (err) {
    console.log("⚠️  Fake Store API failed, using fallback.");

    const fallback = [
      { id: 1, name: "Vibe Tee", price: 499, image: "" },
      { id: 2, name: "Hoodie", price: 1299, image: "" },
      { id: 3, name: "Cap", price: 299, image: "" },
      { id: 4, name: "Bottle", price: 399, image: "" },
      { id: 5, name: "Sticker Pack", price: 149, image: "" },
      { id: 6, name: "Tote Bag", price: 349, image: "" },
    ];

    const stmt = await db.prepare(
      `INSERT OR REPLACE INTO products (id, name, price, image)
       VALUES (?, ?, ?, ?)`
    );

    for (const p of fallback) {
      await stmt.run(p.id, p.name, p.price, p.image);
    }
    await stmt.finalize();

    console.log("✅ Seeded fallback products successfully.");
  }

  await db.close();
}

seed().catch(console.error);
