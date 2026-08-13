"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Clock,
  Eye,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface DashboardData {
  stats: {
    totalProducts: number;
    activeProducts: number;
    draftProducts: number;
    totalOrders: number;
    pendingOrders: number;
    totalCustomers: number;
    totalRevenue: number;
  };
  lowStockProducts: Array<{
    id: string;
    quantity: number;
    product: { id: string; name: string; sku: string; images: { url: string }[] };
  }>;
  recentOrders: Array<{
    id: string;
    status: string;
    total: number;
    created_at: string;
    user: { first_name: string; last_name: string } | null;
  }>;
  recentProducts: Array<{
    id: string;
    name: string;
    price: number;
    status: string;
    created_at: string;
    category: { name: string } | null;
    images: { url: string }[];
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-gray-200" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-xl bg-gray-200" />
          <div className="h-80 animate-pulse rounded-xl bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!data) return <p className="text-gray-500">Failed to load dashboard data.</p>;

  const statCards = [
    {
      label: "Total Revenue",
      value: formatPrice(data.stats.totalRevenue),
      icon: DollarSign,
      color: "bg-green-500",
      href: "/admin/orders",
    },
    {
      label: "Total Orders",
      value: data.stats.totalOrders.toString(),
      sub: `${data.stats.pendingOrders} pending`,
      icon: ShoppingCart,
      color: "bg-blue-500",
      href: "/admin/orders",
    },
    {
      label: "Products",
      value: data.stats.totalProducts.toString(),
      sub: `${data.stats.draftProducts} drafts`,
      icon: Package,
      color: "bg-purple-500",
      href: "/admin/products",
    },
    {
      label: "Customers",
      value: data.stats.totalCustomers.toString(),
      icon: Users,
      color: "bg-amber-500",
      href: "/admin/customers",
    },
  ];

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-blue-100 text-blue-800",
    processing: "bg-indigo-100 text-indigo-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-gray-900">Dashboard</h1>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#dc2626] px-4 py-2 text-sm font-bold text-white hover:bg-[#b91c1c]"
        >
          + Add Product
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="mt-1 text-2xl font-black text-gray-900">{stat.value}</p>
                  {stat.sub && (
                    <p className="text-xs text-gray-400">{stat.sub}</p>
                  )}
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-bold text-gray-900">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs font-semibold text-[#dc2626] hover:underline">
              View All →
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {data.recentOrders.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">No orders yet.</div>
            ) : (
              data.recentOrders.slice(0, 5).map((order) => (
                <Link
                  key={order.id}
                  href={`/admin/orders/${order.id}`}
                  className="flex items-center justify-between px-5 py-3 hover:bg-gray-50"
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {order.user ? `${order.user.first_name} ${order.user.last_name}` : "Guest"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-900">
                      {formatPrice(order.total)}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[order.status] || "bg-gray-100 text-gray-800"}`}>
                      {order.status}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Low Stock Alerts
            </h2>
            <Link href="/admin/inventory" className="text-xs font-semibold text-[#dc2626] hover:underline">
              View All →
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {data.lowStockProducts.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">All products are well stocked.</div>
            ) : (
              data.lowStockProducts.slice(0, 5).map((item) => (
                <div key={item.id} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-lg bg-gray-100">
                      {item.product?.images?.[0]?.url && (
                        <img
                          src={item.product.images[0].url}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.product?.name}</p>
                      <p className="text-xs text-gray-400">{item.product?.sku}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${item.quantity <= 0 ? "text-red-600" : "text-amber-600"}`}>
                    {item.quantity} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="font-bold text-gray-900">Recent Products</h2>
          <Link href="/admin/products" className="text-xs font-semibold text-[#dc2626] hover:underline">
            View All →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.recentProducts.slice(0, 5).map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-gray-100">
                        {product.images?.[0]?.url && (
                          <img
                            src={product.images[0].url}
                            alt=""
                            className="h-full w-full object-contain"
                          />
                        )}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-500">
                    {product.category?.name || "-"}
                  </td>
                  <td className="px-5 py-3 text-sm font-semibold text-gray-900">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      product.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-400">
                    {new Date(product.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
