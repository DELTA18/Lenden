import api from "../lib/axios";

export const getTransactions = () =>
  api.get("/transactions");

export const transferFunds = (data) =>
  api.post("/transactions/transfer", data);
