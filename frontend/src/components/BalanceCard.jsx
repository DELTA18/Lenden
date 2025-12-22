import { Card, CardContent } from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function BalanceCard({ balance }) {
  const name = localStorage.getItem("userName") || "User";

  return (
    <Card className="relative overflow-hidden">
      {/* subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />

      <CardContent className="relative p-6 flex items-center justify-between">
        {/* Left content */}
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">
            Welcome back
          </p>

          <h2 className="text-xl font-semibold tracking-tight">
            {name}
          </h2>

          <div className="mt-4">
            <p className="text-sm text-muted-foreground">
              Current Balance
            </p>
            <p className="text-3xl font-bold tracking-tight">
              ₹ {balance}
            </p>
          </div>
        </div>

        {/* Right icon */}
        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Wallet className="h-6 w-6 text-primary" />
        </div>
      </CardContent>
    </Card>
  );
}
