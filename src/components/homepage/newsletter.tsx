"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <section className="bg-[#f8f8f8] py-10">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-1 text-xl font-bold uppercase tracking-wide">
              Newsletter
            </h2>
            <p className="text-sm text-muted-foreground">
              Be the first to know about new products and exclusive deals.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button
              type="submit"
              className="bg-[#dc2626] px-6 text-sm font-bold uppercase hover:bg-[#b91c1c]"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
