import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const filter = searchParams.get("filter") || "all";

  let query = supabase
    .from("inventory")
    .select("*, products(name, sku, price, images:url, is_primary)", { count: "exact" });

  if (search) {
    query = query.or(`products.name.ilike.%${search}%,products.sku.ilike.%${search}%`);
  }

  if (filter === "low") {
    query = query.filter("quantity", "gt", 0).filter("quantity", "lte", "low_stock_threshold");
  } else if (filter === "out") {
    query = query.eq("quantity", 0);
  } else if (filter === "in") {
    query = query.gt("quantity", 0);
  }

  const { data, error } = await query.order("quantity", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ data });
}

export async function PUT(request: NextRequest) {
  const supabase = await createClient();
  const body = await request.json();
  const { id, ...updateData } = body;

  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("inventory")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}
