import { Shield, Truck, Lock, Headphones } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "100% Authentic",
    description: "Sourced Directly",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Worldwide Delivery",
  },
  {
    icon: Lock,
    title: "Secure Payment",
    description: "100% Secure Checkout",
  },
  {
    icon: Headphones,
    title: "Great Support",
    description: "We're here to help",
  },
];

export function TrustBadges() {
  return (
    <section className="border-y bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex items-center gap-3 px-4 py-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[#dc2626]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide">
                    {badge.title}
                  </h3>
                  <p className="text-[11px] text-muted-foreground">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
