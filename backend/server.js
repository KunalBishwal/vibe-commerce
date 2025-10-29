import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import { initDB } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const MOCK_USER_ID = 1;

const db = await initDB();

/* -------------------- PRODUCTS -------------------- */

app.get("/api/products", async (req, res) => {
  try {
    const products = await db.all("SELECT * FROM products");
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});


app.get("/api/products/sync", async (req, res) => {
  try {
    const response = await fetch("https://fakestoreapi.com/products?limit=6");
    const data = await response.json();

    const stmt = await db.prepare(`
      INSERT OR REPLACE INTO products (id, name, price, image)
      VALUES (?, ?, ?, ?)
    `);

    for (const p of data) {
      await stmt.run(p.id, p.title.slice(0, 40), p.price, p.image);
    }
    await stmt.finalize();

    res.json({ ok: true, added: data.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch from FakeStoreAPI" });
  }
});

/* -------------------- CART -------------------- */


app.get("/api/cart", async (req, res) => {
  try {
    const items = await db.all(
      `SELECT c.id, c.productId, c.qty AS quantity, p.name, p.price, p.image
       FROM cart c JOIN products p ON c.productId = p.id
       WHERE c.userId = ?`,
      [MOCK_USER_ID]
    );
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    res.json({ items, total: Number(total.toFixed(2)) });
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});


app.post("/api/cart", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const qty = quantity || 1;

    if (!productId || qty <= 0) {
      return res.status(400).json({ error: "Invalid productId or quantity" });
    }

    await db.run(
      `INSERT INTO cart (userId, productId, qty)
       VALUES (?, ?, ?)
       ON CONFLICT(userId, productId) DO UPDATE SET qty = excluded.qty`,
      [MOCK_USER_ID, productId, qty]
    );

 
    const updatedItem = await db.get(
      `SELECT c.id, c.productId, c.qty AS quantity, p.name, p.price, p.image
       FROM cart c JOIN products p ON c.productId = p.id
       WHERE c.userId = ? AND c.productId = ?`,
      [MOCK_USER_ID, productId]
    );

    res.status(201).json(updatedItem);
  } catch (err) {
    console.error("Error updating cart:", err);
    res.status(500).json({ error: "Failed to update cart" });
  }
});


app.delete("/api/cart/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.run("DELETE FROM cart WHERE id = ? AND userId = ?", [
      id,
      MOCK_USER_ID,
    ]);

    const items = await db.all(
      `SELECT c.id, c.productId, c.qty AS quantity, p.name, p.price, p.image
       FROM cart c JOIN products p ON c.productId = p.id
       WHERE c.userId = ?`,
      [MOCK_USER_ID]
    );

    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    res.json({ items, total: Number(total.toFixed(2)) });
  } catch (err) {
    console.error("Error deleting from cart:", err);
    res.status(500).json({ error: "Failed to remove from cart" });
  }
});

/* -------------------- CHECKOUT -------------------- */

app.post("/api/checkout", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res.status(400).json({ error: "Name and email required" });

    const items = await db.all(
      `SELECT c.productId, c.qty AS quantity, p.name, p.price, p.image
       FROM cart c JOIN products p ON c.productId = p.id
       WHERE c.userId = ?`,
      [MOCK_USER_ID]
    );

    if (!items.length)
      return res.status(400).json({ error: "Cart is empty" });

    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const receipt = {
      orderId: "R-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      total: Number(total.toFixed(2)),
      items,
      timestamp: new Date().toISOString(),
    };

    await db.run("DELETE FROM cart WHERE userId = ?", [MOCK_USER_ID]);
    res.json(receipt);
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Failed to process checkout" });
  }
});

/* -------------------- GENERAL -------------------- */

app.get("/api/health", (_, res) => res.json({ ok: true }));

app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`✅ Backend running on http://localhost:${PORT}`)
);
