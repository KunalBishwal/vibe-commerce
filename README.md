# 🛒 Vibe Commerce – Full Stack Mock E-Com Cart

A full-stack shopping-cart app built for the **Vibe Commerce internship assignment**.  
Implements product listing, cart management, checkout flow, and DB persistence using **React + Vite**, **Node**, and **SQLite**.

---

## 🚀 Tech Stack

**Frontend:** React (Vite + TypeScript) · TailwindCSS · React Query · ShadCN UI  
**Backend:** Node.js · Express · SQLite · Fake Store API integration  

---

## ⚙️ Project Structure

``` bash
/vibe-mock-cart
│
├── /backend # Express + SQLite API
│ ├── db.js
│ ├── seed.js
│ ├── server.js
│ └── package.json
│
├── /frontend # React (Vite) client
│ ├── src/
│ ├── public/
│ ├── vite.config.ts
│ └── package.json
│
└── README.md
```
---
## 🧩 Core Features

✅ Product grid (fetched from Fake Store API)  
✅ Add / Remove / Update items in cart  
✅ Cart total + live price updates  
✅ Checkout form (name + email) → Mock receipt with timestamp  
✅ Database persistence (mock user ID = 1)  
✅ Error handling + toast notifications  
✅ Responsive UI with modern glassmorphism  

**Bonus implemented:**  
- Fake Store API integration ✔️  
- SQLite persistence ✔️  
- Error handling ✔️  
- Responsive design ✔️  

---

## 🧠 API Endpoints

| Method | Endpoint             | Description |
|---------|----------------------|--------------|
| GET     | `/api/products`      | Get mock products |
| POST    | `/api/cart`          | Add item to cart { productId, qty } |
| GET     | `/api/cart`          | Get all cart items + total |
| DELETE  | `/api/cart/:id`      | Remove item by ID |
| POST    | `/api/checkout`      | Mock checkout → receipt |

---

## 🧩 Local Setup & Run

### 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/vibe-commerce-cart.git
cd vibe-commerce-cart

``` bash

Include:

/screenshots folder with UI images

1–2 min Loom/YouTube video showing:

 - Products load

 - Add to cart

 - Remove / update cart

 - Checkout → Receipt

```