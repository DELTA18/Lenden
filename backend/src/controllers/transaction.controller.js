import { transferFundsService } from "../services/transaction.service.js";
import AuditLog from "../models/AuditLog.model.js";

export const transferFunds = async (req, res, next) => {
  try {
    const { receiverId, amount } = req.body;

    if (!receiverId || !amount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await transferFundsService({
      senderId: req.user._id,
      receiverId,
      amount: Number(amount),
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message || "Transaction failed",
    });
  }
};

export const getTransactionHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const transactions = await AuditLog.find({
      $or: [{ senderId: userId }, { receiverId: userId }],
    })
      .sort({ createdAt: -1 })
      .populate("senderId", "name email")
      .populate("receiverId", "name email");

    res.json(transactions);
  } catch (error) {
    next(error);
  }
};
