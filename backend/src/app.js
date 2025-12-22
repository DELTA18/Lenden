import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import transactionRoutes from "./routes/transaction.routes.js";
import userRoutes from "./routes/user.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// ✅ CORS (ALLOW FRONTEND)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// routes
app.use("/auth", authRoutes);
app.use("/transactions", transactionRoutes);
app.use("/users", userRoutes);

// health check
app.get("/", (req, res) => {
  res.json({ status: "Backend running 🚀" });
});

// error handler
app.use(errorHandler);

export default app;
