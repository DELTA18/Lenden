import { useEffect, useState } from "react";
import { getTransactions } from "../../api/transaction.api";

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    setLoading(true);
    const res = await getTransactions();
    setTransactions(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return { transactions, loading, refresh: fetchTransactions };
}
