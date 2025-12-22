# 💸 Lenden — Secure Money Transfer Dashboard

## 📌 Project Overview

**Lenden** is a full-stack web application that allows users to securely transfer money between accounts while ensuring **atomicity and consistency** of transactions.

The core objective of this project is to demonstrate:
- Correct handling of multi-user money transfers
- Use of database transactions to prevent partial updates
- Clean backend architecture
- A modern, intuitive frontend dashboard


## Screen Recording
https://drive.google.com/file/d/1QL3c2q6xhgcyJAJySFb3fF0Jxjku9-eO/view?usp=sharing

---

## 🚀 Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected routes (backend + frontend)

### 💰 Account Management
- Each user has an account with a balance
- Balance is stored and managed **only on the backend**
- Initial balance assigned at registration

### 🔁 Money Transfer
- Transfer funds to other users via dropdown (no manual user ID entry)
- Fully **atomic transactions** using MongoDB transactions
- Automatic rollback on failure (e.g. insufficient balance)

### 📜 Transaction History
- View all sent and received transactions
- Clear distinction between **Sent** and **Received**
- Status indicators (`SUCCESS` / `FAILED`)

### 📊 Dashboard
- Current balance overview
- Money flow visualization (sent vs received)
- Clean, responsive, professional UI

---

### Implementation Approach
- Each user has an account with a balance stored in the database
- Money transfers are handled using **MongoDB transactions** to ensure atomic debit and credit
- All transfers generate an audit/transaction log
- The frontend consumes backend APIs and presents data via a responsive dashboard UI

---

## 📂 Project Structure

```
lenden/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── config/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   └── lib/
│   └── package.json
│
└── README.md
```
---
## ⚙️ Setup / Run Instructions

### 1️⃣ Prerequisites
Ensure the following are installed:
- Node.js (v18+ recommended)
- MongoDB (with replica set support)
- npm or yarn

---

### 2️⃣ Clone Repository
```bash
git clone <your-github-repo-link>
cd lenden
```

---

### 3️⃣ Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/lenden
JWT_SECRET=your_secret_key
```

#### MongoDB Replica Set (Required)
MongoDB transactions require a replica set.

```bash
mongod --replSet rs0 --dbpath <path-to-db>
mongosh
rs.initiate()
```

Start backend:
```bash
npm run dev
```

Backend runs on:
```
http://localhost:5000
```

---

### 4️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

---

## 🔐 API Documentation

### Authentication APIs
| Method | Endpoint | Description |
|------|--------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login user |
| GET  | `/auth/me` | Get logged-in user details |

---

### User APIs
| Method | Endpoint | Description |
|------|--------|-------------|
| GET | `/users` | Fetch all users except logged-in user |

---

### Transaction APIs
| Method | Endpoint | Description |
|------|--------|-------------|
| POST | `/transactions` | Transfer funds between users |
| GET | `/transactions` | Fetch transaction history |

> All protected routes require a valid JWT token.

---

## 🗄️ Database Schema

### User Model
```js
User {
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  balance: Number,
  createdAt: Date
}
```

---

### Transaction / AuditLog Model
```js
Transaction {
  _id: ObjectId,
  senderId: ObjectId (User),
  receiverId: ObjectId (User),
  amount: Number,
  status: "SUCCESS" | "FAILED",
  createdAt: Date
}
```

---

### Key Database Design Notes
- Balance updates occur **only inside MongoDB transactions**
- If any operation fails, the entire transaction is rolled back
- This guarantees consistency and prevents partial transfers

---

## 🤖 AI Tool Usage Log

### Tools Used
- **ChatGPT (OpenAI)**
- **Gemini**
- **claude**

### Usage Description
The AI tool was used for:
- Architectural guidance for backend and frontend structure
- Designing MongoDB transaction-based fund transfer logic
- Improving UI/UX components using Tailwind CSS and shadcn/ui
- Debugging MongoDB replica set and transaction-related issues
- Drafting and refining project documentation (README.md)

### Human Oversight
All code was:
- Reviewed
- Modified
- Integrated manually by the developer

The AI tool assisted in ideation and troubleshooting but did not autonomously generate the final project.

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- shadcn/ui
- Recharts
- Axios

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication

---



## ✅ Conclusion

This project demonstrates:
- Proper backend transaction handling
- Secure authentication flows
- Clean, maintainable frontend design
- Real-world full-stack system thinking

Built with correctness, clarity, and reliability as primary goals.
