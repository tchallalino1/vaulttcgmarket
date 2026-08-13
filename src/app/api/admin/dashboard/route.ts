import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  // Get counts
  const [
    { count: totalProducts },
    { count: activeProducts },
    { count: draftProducts },
    { count: totalOrders },
    { count: pendingOrders },
    { count: totalCustomers },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
  ]);

  // Get revenue
  const { data: revenueData } = await supabase
    .from("orders")
    .select("total")
    .not("status", "eq", "cancelled");

  const totalRevenue = revenueData?.reduce((sum, order) => sum + (order.total || 0), 0) || 0;

  // Get low stock products
  const { data: lowStockProducts } = await supabase
    .from("inventory")
    .select("*, product:products(id, name, sku, images:product_images(url, is_primary))")
    .lte("quantity", 5)
    .order("quantity", { ascending: true })
    .limit(10);

  // Get recent orders
  const { data: recentOrders } = await supabase
    .from("orders")
    .select("*, user:profiles(first_name, last_name)")
    .order("created_at", { ascending: false })
    .limit(10);

  // Get recent products
  const { data: recentProducts } = await supabase
    .from("products")
    .select("*, category:categories(name), images:product_images(url, is_primary)")
    .order("created_at", { ascending: false })
    .limit(10);

  return NextResponse.json({
    stats: {
      totalProducts: totalProducts || 0,
      activeProducts: activeProducts || 0,
      draftProducts: draftProducts || 0,
      totalOrders: totalOrders || 0,
      pendingOrders: pendingOrders || 0,
      totalCustomers: totalCustomers || 0,
      totalRevenue,
    },
    lowStockProducts: lowStockProducts || [],
    recentOrders: recentOrders || [],
    recentProducts: recentProducts || [],
  });
}
