export const SITE_NAME = "VaultTCGMarket";
export const SITE_DESCRIPTION =
  "Your premier destination for Pokémon cards. Shop singles, sealed products, graded cards, and accessories.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const PRODUCT_CONDITIONS = [
  { value: "near_mint", label: "Near Mint" },
  { value: "lightly_played", label: "Lightly Played" },
  { value: "moderately_played", label: "Moderately Played" },
  { value: "heavily_played", label: "Heavily Played" },
  { value: "damaged", label: "Damaged" },
  { value: "sealed", label: "Sealed" },
] as const;

export const PRODUCT_LANGUAGES = [
  { value: "english", label: "English" },
  { value: "japanese", label: "Japanese" },
  { value: "korean", label: "Korean" },
  { value: "chinese", label: "Chinese" },
  { value: "french", label: "French" },
  { value: "german", label: "German" },
  { value: "spanish", label: "Spanish" },
  { value: "italian", label: "Italian" },
  { value: "portuguese", label: "Portuguese" },
] as const;

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
  { value: "name_desc", label: "Name: Z to A" },
  { value: "best_sellers", label: "Best Sellers" },
  { value: "rating", label: "Top Rated" },
] as const;

export const ITEMS_PER_PAGE = 24;

export const CATEGORIES = [
  { name: "Pokemon", slug: "pokemon", icon: "Sparkles" },
  { name: "Singles", slug: "singles", icon: "CreditCard" },
  { name: "Booster Boxes", slug: "booster-boxes", icon: "Package" },
  { name: "Booster Packs", slug: "booster-packs", icon: "Package" },
  { name: "Elite Trainer Boxes", slug: "elite-trainer-boxes", icon: "Package" },
  { name: "Graded Cards", slug: "graded-cards", icon: "Award" },
  { name: "Accessories", slug: "accessories", icon: "Package" },
  { name: "Deals", slug: "deals", icon: "Tag" },
  { name: "New Arrivals", slug: "new-arrivals", icon: "Clock" },
] as const;

export const NAV_LINKS = [
  { label: "All Categories", href: "/categories" },
  { label: "Pokemon", href: "/category/pokemon" },
  { label: "Singles", href: "/category/singles" },
  { label: "Sealed Products", href: "/category/sealed-products" },
  { label: "Graded Cards", href: "/category/graded-cards" },
  { label: "Accessories", href: "/category/accessories" },
  { label: "Deals", href: "/deals" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Preorders", href: "/preorders" },
  { label: "Sell To Us", href: "/sell-to-us" },
] as const;

export const CART_COOKIE_NAME = "vaulttcg_cart";

export const ANNOUNCEMENT_BAR = {
  enabled: true,
  text: "Free shipping on orders over $75! Use code VAULT10 for 10% off your first order.",
  link: null,
};

export const TRUST_BADGES = [
  {
    icon: "Shield",
    title: "100% Authentic",
    description: "Sourced Directly",
  },
  {
    icon: "Truck",
    title: "Fast Shipping",
    description: "Worldwide Delivery",
  },
  {
    icon: "Lock",
    title: "Secure Payment",
    description: "100% Secure Checkout",
  },
  {
    icon: "Headphones",
    title: "Great Support",
    description: "We're here to help",
  },
] as const;
