import mongoose from "mongoose";
import User from "../models/User.model.js";
import AuditLog from "../models/AuditLog.model.js";

export const transferFundsService = async ({
  senderId,
  receiverId,
  amount,
}) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    if (senderId.toString() === receiverId.toString()) {
      const err = new Error("Sender and receiver cannot be the same");
      err.statusCode = 400;
      throw err;
    }

    if (amount <= 0) {
      const err = new Error("Transfer amount must be greater than zero");
      err.statusCode = 400;
      throw err;
    }

    const sender = await User.findById(senderId).session(session);
    const receiver = await User.findById(receiverId).session(session);

    if (!sender || !receiver) {
      const err = new Error("Sender or receiver not found");
      err.statusCode = 404;
      throw err;
    }

    if (sender.balance < amount) {
      const err = new Error("Insufficient balance");
      err.statusCode = 400;
      throw err;
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save({ session });
    await receiver.save({ session });

    await AuditLog.create(
      [
        {
          senderId,
          receiverId,
          amount,
          status: "SUCCESS",
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    return {
      message: "Transfer successful",
      senderBalance: sender.balance,
    };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();

    await AuditLog.create({
      senderId,
      receiverId,
      amount,
      status: "FAILED",
    });

    throw error;
  }
};
