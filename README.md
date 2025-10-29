# 🛒 Vibe Commerce – Full Stack Mock E-Com Cart

A full-stack shopping cart web app built for the **Vibe Commerce Internship Assignment**.  
Implements product listing, cart management, checkout flow, and database persistence using **React (Vite)**, **Node.js (Express)**, and **SQLite**.

---

## 🚀 Tech Stack

**Frontend**
- React (Vite + TypeScript)
- TailwindCSS
- React Query
- ShadCN UI
- Lucide Icons

**Backend**
- Node.js
- Express.js
- SQLite
- Fake Store API Integration

---

## 📂 Project Structure

```bash
/vibe-commerce
│
├── /backend                 # Express + SQLite backend API
│   ├── db.js
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
├── /frontend                # React + Vite frontend
│   ├── src/
│   ├── public/
│   ├── vite.config.ts
│   └── package.json
│
└── README.md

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
```
## ⚙️ Local Setup & Run

### 1️⃣ Clone Repository
```bash
git clone https://github.com/KunalBishwal/vibe-commerce
cd vibe-commerce
```
### 1️⃣ Setup Backend
``` bash
cd backend
npm install
npm run seed     # Seed database with sample products
npm run dev      # Starts backend on http://localhost:4000
```
### 1️⃣ Setup Frontend
```bash
cd ../frontend
npm install
npm run dev      # Starts frontend on http://localhost:8080
```

## 🧾 Demo

🎥 **Loom Video Walkthrough:**  
[https://www.loom.com/share/684f4690cb0041f2b97c66b115b6633c](https://www.loom.com/share/684f4690cb0041f2b97c66b115b6633c)

📦 **GitHub Repository:**  
[https://github.com/KunalBishwal/vibe-commerce](https://github.com/KunalBishwal/vibe-commerce)

---

## 👨‍💻 Author

**Kunal Bishwal**  
Full Stack Developer · Engineering Student @ SRM University  

📧 **Email:** [kunalbishwal@gmail.com](mailto:kunalbishwal@gmail.com)  
🔗 **GitHub:** [https://github.com/KunalBishwal](https://github.com/KunalBishwal)

