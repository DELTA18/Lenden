import { Router } from "express";
import {
  transferFunds,
  getTransactionHistory,
} from "../controllers/transaction.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

// POST /transactions/transfer
router.post("/transfer", protect, transferFunds);

// GET /transactions
router.get("/", protect, getTransactionHistory);

export default router;
