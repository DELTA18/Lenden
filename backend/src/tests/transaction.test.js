import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import User from "../models/User.model.js";
import AuditLog from "../models/AuditLog.model.js";
import { connectDB } from "../config/db.js";

let senderToken;
let senderId;
let receiverId;

beforeEach(async () => {
  await AuditLog.deleteMany();
});

beforeAll(async () => {
  await connectDB();
  await User.deleteMany();
  await AuditLog.deleteMany();

  // create sender
  const senderRes = await request(app)
    .post("/auth/register")
    .send({
      name: "Sender",
      email: "sender@test.com",
      password: "password123",
    });

  senderToken = senderRes.body.token;
  senderId = senderRes.body.id;

  // create receiver
  const receiverRes = await request(app)
    .post("/auth/register")
    .send({
      name: "Receiver",
      email: "receiver@test.com",
      password: "password123",
    });

  receiverId = receiverRes.body.id;
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Transaction Service", () => {
  it("should transfer funds atomically", async () => {
    const senderBefore = await User.findById(senderId);
    const receiverBefore = await User.findById(receiverId);

    const res = await request(app)
      .post("/transactions/transfer")
      .set("Authorization", `Bearer ${senderToken}`)
      .send({
        receiverId,
        amount: 200,
      });

    expect(res.statusCode).toBe(200);

    const senderAfter = await User.findById(senderId);
    const receiverAfter = await User.findById(receiverId);

    expect(senderAfter.balance).toBe(senderBefore.balance - 200);
    expect(receiverAfter.balance).toBe(receiverBefore.balance + 200);

    const auditLogs = await AuditLog.find({ status: "SUCCESS" });
    expect(auditLogs.length).toBe(1);
  });

  it("should rollback transaction on insufficient balance", async () => {
    const senderBefore = await User.findById(senderId);
    const receiverBefore = await User.findById(receiverId);

    const res = await request(app)
      .post("/transactions/transfer")
      .set("Authorization", `Bearer ${senderToken}`)
      .send({
        receiverId,
        amount: 100000, // impossible amount
      });

    expect(res.statusCode).toBe(500);

    const senderAfter = await User.findById(senderId);
    const receiverAfter = await User.findById(receiverId);

    // balances unchanged
    expect(senderAfter.balance).toBe(senderBefore.balance);
    expect(receiverAfter.balance).toBe(receiverBefore.balance);

    const failedLogs = await AuditLog.find({ status: "FAILED" });
    expect(failedLogs.length).toBe(1);
  });
});
