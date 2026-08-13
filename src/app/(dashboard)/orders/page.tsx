"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

const orders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "delivered",
    total: 299.99,
    items: 3,
  },
  {
    id: "ORD-002",
    date: "2024-01-10",
    status: "shipped",
    total: 89.99,
    items: 1,
  },
  {
    id: "ORD-003",
    date: "2024-01-05",
    status: "processing",
    total: 199.99,
    items: 2,
  },
];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500",
  processing: "bg-blue-500",
  shipped: "bg-purple-500",
  delivered: "bg-green-500",
  cancelled: "bg-red-500",
};

export default function OrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
        <CardDescription>View and track your orders</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div>
                <p className="font-medium">{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.date}</p>
              </div>
              <div className="text-right">
                <Badge
                  variant="secondary"
                  className={statusColors[order.status]}
                >
                  {order.status}
                </Badge>
                <p className="mt-1 text-sm text-muted-foreground">
                  {order.items} items
                </p>
              </div>
              <span className="font-semibold">{formatPrice(order.total)}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
