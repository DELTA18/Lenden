import express from "express";
import authRoutes from "./routes/auth.routes.js";
import transactionRoutes from "./routes/transaction.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/auth", authRoutes);
app.use("/transactions", transactionRoutes);

// health check
app.get("/", (req, res) => {
  res.json({ status: "Backend running 🚀" });
});

// error handler (last)
app.use(errorHandler);

export default app;
