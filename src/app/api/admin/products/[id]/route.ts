import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { id } = await params;

  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(id, name), pokemon_set:pokemon_sets(id, name), images:product_images(*), inventory(*)")
    .eq("id", id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { id } = await params;
  const body = await request.json();

  const { images, inventory, ...productData } = body;

  // Update slug if name changed
  if (productData.name) {
    productData.slug = productData.name
      .toLowerCase()
      .replace(/[^\w ]+/g, "")
      .replace(/ +/g, "-");
  }

  const { data: product, error: productError } = await supabase
    .from("products")
    .update(productData)
    .eq("id", id)
    .select()
    .single();

  if (productError) {
    return NextResponse.json({ error: productError.message }, { status: 500 });
  }

  // Update images if provided
  if (images) {
    // Delete existing images
    await supabase.from("product_images").delete().eq("product_id", id);

    // Insert new images
    if (images.length > 0) {
      const imageInserts = images.map((img: { url: string; alt_text?: string; is_primary?: boolean }, index: number) => ({
        product_id: id,
        url: img.url,
        alt_text: img.alt_text || productData.name,
        sort_order: index,
        is_primary: index === 0 || img.is_primary,
      }));

      await supabase.from("product_images").insert(imageInserts);
    }
  }

  // Update inventory if provided
  if (inventory) {
    await supabase
      .from("inventory")
      .update({
        quantity: inventory.quantity,
        low_stock_threshold: inventory.low_stock_threshold,
      })
      .eq("product_id", id);
  }

  return NextResponse.json({ data: product });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { id } = await params;

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
