import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

export default function TransactionTable({ transactions }) {
  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>
          A record of your recent account activity
        </CardDescription>
      </CardHeader>

      <CardContent>
        {transactions.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No transactions yet
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead className="w-[140px]">
                    Type
                  </TableHead>
                  <TableHead>Party</TableHead>
                  <TableHead className="text-right">
                    Amount
                  </TableHead>
                  <TableHead className="text-right">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {transactions.map((tx) => {
                  const isSender =
                    tx.senderId?._id === tx.currentUserId;

                  return (
                    <TableRow
                      key={tx._id}
                      className="hover:bg-muted/50 transition-colors"
                    >
                      {/* Type */}
                      <TableCell>
                        <div className="flex items-center gap-2 font-medium">
                          {isSender ? (
                            <ArrowUpRight className="h-4 w-4 text-red-500" />
                          ) : (
                            <ArrowDownLeft className="h-4 w-4 text-green-500" />
                          )}
                          {isSender ? "Sent" : "Received"}
                        </div>
                      </TableCell>

                      {/* Party */}
                      <TableCell className="text-muted-foreground">
                        {isSender
                          ? tx.receiverId?.name
                          : tx.senderId?.name}
                      </TableCell>

                      {/* Amount */}
                      <TableCell className="text-right font-semibold">
                        ₹ {tx.amount}
                      </TableCell>

                      {/* Status */}
                      <TableCell className="text-right">
                        <Badge
                          variant="outline"
                          className={
                            tx.status === "SUCCESS"
                              ? "border-green-500/30 text-green-600"
                              : "border-red-500/30 text-red-600"
                          }
                        >
                          {tx.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
