import { createClient } from "@/lib/supabase/client";
import type { Product, Category, PaginatedResponse, SearchFilters } from "@/types";
import { ITEMS_PER_PAGE } from "@/constants";

const supabase = createClient();

export async function getProducts(
  filters: SearchFilters = {}
): Promise<PaginatedResponse<Product>> {
  const {
    query,
    category_id,
    pokemon_set_id,
    min_price,
    max_price,
    condition,
    language,
    rarity,
    sort_by,
    sort_order = "desc",
    page = 1,
    per_page = ITEMS_PER_PAGE,
  } = filters;

  let queryBuilder = supabase
    .from("products")
    .select("*, product_images(*)", { count: "exact" });

  if (query) {
    queryBuilder = queryBuilder.ilike("name", `%${query}%`);
  }

  if (category_id) {
    queryBuilder = queryBuilder.eq("category_id", category_id);
  }

  if (pokemon_set_id) {
    queryBuilder = queryBuilder.eq("pokemon_set_id", pokemon_set_id);
  }

  if (min_price !== undefined) {
    queryBuilder = queryBuilder.gte("price", min_price);
  }

  if (max_price !== undefined) {
    queryBuilder = queryBuilder.lte("price", max_price);
  }

  if (condition && condition.length > 0) {
    queryBuilder = queryBuilder.in("condition", condition);
  }

  if (language && language.length > 0) {
    queryBuilder = queryBuilder.in("language", language);
  }

  if (rarity && rarity.length > 0) {
    queryBuilder = queryBuilder.in("rarity", rarity);
  }

  if (sort_by) {
    queryBuilder = queryBuilder.order(sort_by, { ascending: sort_order === "asc" });
  } else {
    queryBuilder = queryBuilder.order("created_at", { ascending: false });
  }

  const from = (page - 1) * per_page;
  const to = from + per_page - 1;

  queryBuilder = queryBuilder.range(from, to);

  const { data, count, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  const total = count || 0;

  return {
    data: data || [],
    total,
    page,
    per_page,
    total_pages: Math.ceil(total / per_page),
  };
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_images(*), categories(*), pokemon_sets(*)")
    .eq("slug", slug)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("is_featured", true)
    .limit(12);

  if (error) {
    throw error;
  }

  return data || [];
}

export async function getNewArrivals(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("is_new_arrival", true)
    .order("created_at", { ascending: false })
    .limit(12);

  if (error) {
    throw error;
  }

  return data || [];
}

export async function getBestSellers(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("is_best_seller", true)
    .limit(12);

  if (error) {
    throw error;
  }

  return data || [];
}

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");

  if (error) {
    throw error;
  }

  return data || [];
}
