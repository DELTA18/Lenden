import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function MoneyFlowChart({ transactions, userId }) {
  let sent = 0;
  let received = 0;

  transactions.forEach((tx) => {
    if (tx.status !== "SUCCESS") return;

    if (tx.senderId?._id === userId) {
      sent += tx.amount;
    } else if (tx.receiverId?._id === userId) {
      received += tx.amount;
    }
  });

  const data = [
    { name: "Sent", amount: sent },
    { name: "Received", amount: received },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          Money Flow
        </CardTitle>
      </CardHeader>

      <CardContent className="h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              fontSize={12}
            />
            <Tooltip />
            <Bar
              dataKey="amount"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
