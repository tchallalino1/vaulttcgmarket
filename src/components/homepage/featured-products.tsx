import { ProductCard } from "@/components/product/product-card";

const featuredProducts = [
  { id: "1", name: "Charizard ex", cardNumber: "234/091", setCode: "sv3pt5", condition: "Near Mint", price: 299.99, compareAtPrice: 349.99, badge: "new" as const },
  { id: "2", name: "Pikachu ex", cardNumber: "238/091", setCode: "sv3pt5", condition: "Near Mint", price: 199.99, badge: "hot" as const },
  { id: "3", name: "Gengar ex", cardNumber: "104/091", setCode: "sv3pt5", condition: "Near Mint", price: 89.99, badge: "sale" as const },
  { id: "4", name: "Paldea Evolved Booster Box", condition: "Sealed", price: 139.99, badge: null },
  { id: "5", name: "Crown Zenith Elite Trainer Box", condition: "Sealed", price: 89.99, badge: null },
];

export function FeaturedProducts() {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold uppercase tracking-wide">
            Featured Products
          </h2>
          <a
            href="/products"
            className="text-xs font-medium text-[#dc2626] hover:underline"
          >
            View All →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
