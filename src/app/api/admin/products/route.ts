import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "created_at";
  const order = searchParams.get("order") || "desc";

  let query = supabase
    .from("products")
    .select("*, category:categories(id, name), pokemon_set:pokemon_sets(id, name), images:product_images(*)", { count: "exact" });

  if (search) {
    query = query.or(`name.ilike.%${search}%,sku.ilike.%${search}%,card_number.ilike.%${search}%`);
  }

  if (status) {
    query = query.eq("status", status);
  }

  if (category) {
    query = query.eq("category_id", category);
  }

  const { data, count, error } = await query
    .order(sort, { ascending: order === "asc" })
    .range((page - 1) * limit, page * limit - 1);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    data,
    total: count,
    page,
    limit,
    totalPages: Math.ceil((count || 0) / limit),
  });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const body = await request.json();

  const { images, inventory, ...productData } = body;

  // Generate slug
  const slug = productData.name
    .toLowerCase()
    .replace(/[^\w ]+/g, "")
    .replace(/ +/g, "-");

  // Generate SKU if not provided
  if (!productData.sku) {
    productData.sku = `VTG-${Date.now().toString(36).toUpperCase()}`;
  }

  const { data: product, error: productError } = await supabase
    .from("products")
    .insert({ ...productData, slug })
    .select()
    .single();

  if (productError) {
    return NextResponse.json({ error: productError.message }, { status: 500 });
  }

  // Insert images
  if (images && images.length > 0) {
    const imageInserts = images.map((img: { url: string; alt_text?: string; is_primary?: boolean }, index: number) => ({
      product_id: product.id,
      url: img.url,
      alt_text: img.alt_text || productData.name,
      sort_order: index,
      is_primary: index === 0 || img.is_primary,
    }));

    await supabase.from("product_images").insert(imageInserts);
  }

  // Insert inventory
  await supabase.from("inventory").insert({
    product_id: product.id,
    quantity: inventory?.quantity || 0,
    reserved_quantity: 0,
    low_stock_threshold: inventory?.low_stock_threshold || 5,
  });

  return NextResponse.json({ data: product }, { status: 201 });
}
