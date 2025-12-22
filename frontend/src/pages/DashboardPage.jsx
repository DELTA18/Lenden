import { useEffect, useState } from "react";
import BalanceCard from "../components/BalanceCard";
import TransferForm from "../features/transactions/TransferForm";
import TransactionTable from "../features/transactions/TransactionTable";
import MoneyFlowChart from "../components/MoneyFlowChart";
import { useTransactions } from "../features/transactions/useTransactions";
import { getMe } from "../api/auth.api";
import { getUsers } from "../api/user.api";

export default function DashboardPage() {
  const { transactions, loading, refresh } = useTransactions();

  const [me, setMe] = useState(null);
  const [users, setUsers] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [meRes, usersRes] = await Promise.all([
        getMe(),
        getUsers(),
      ]);
      setMe(meRes.data);
      setUsers(usersRes.data);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const enrichedTransactions = transactions.map((tx) => ({
    ...tx,
    currentUserId: me?.id,
  }));

  return (
    <div className="min-h-screen bg-muted p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>

        {/* Top widgets */}
        {!pageLoading && me && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <BalanceCard balance={me.balance} />
            </div>

            <MoneyFlowChart
              transactions={enrichedTransactions}
              userId={me.id}
            />
          </div>
        )}

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-3">
          <TransferForm
            users={users}
            onSuccess={() => {
              refresh();
              fetchDashboardData();
            }}
          />

          <div className="lg:col-span-2">
            {loading ? (
              <div className="h-[280px] rounded-lg bg-muted animate-pulse" />
            ) : (
              <TransactionTable
                transactions={enrichedTransactions}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
