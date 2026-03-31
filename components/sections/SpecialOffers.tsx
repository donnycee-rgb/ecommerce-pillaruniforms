"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ShoppingCart, Timer } from "lucide-react";

import { products, type Product } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useCart } from "@/components/layout/CartContext";

function formatNumber(n: number) {
  return n.toString().padStart(2, "0");
}

export function SpecialOffers() {
  const reduceMotion = useReducedMotion();
  const reducedMotion = reduceMotion ?? false;
  const { addToCart } = useCart();

  // TODO: replace with Supabase fetch
  const saleItems = products.filter((p) => p.isOnSale).slice(0, 4);

  const targetDate = React.useMemo(
    () => new Date("2026-04-20T23:59:59"),
    [],
  );

  // Start from zero on both server and client to avoid hydration mismatches.
  const [remaining, setRemaining] = React.useState(0);

  React.useEffect(() => {
    const update = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setRemaining(diff);
    };

    update();
    const t = window.setInterval(update, 1000);
    return () => window.clearInterval(t);
  }, [targetDate]);

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((remaining / (1000 * 60)) % 60);
  const secs = Math.floor((remaining / 1000) % 60);

  const CountdownBox = ({
    label,
    value,
  }: {
    label: string;
    value: number;
  }) => {
    return (
      <div className="flex flex-col items-center gap-1 rounded-2xl border border-gold/60 bg-charcoal-light/30 px-4 py-3">
        <div className="text-2xl font-extrabold text-gold">
          {formatNumber(value)}
        </div>
        <div className="text-xs font-semibold text-gold-light">
          {label}
        </div>
      </div>
    );
  };

  const headerFade = reducedMotion ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 };

  const containerVariants = {
    hidden: {},
    show: reducedMotion ? {} : { transition: { staggerChildren: 0.1 } },
  } as const;

  return (
    <section id="offers" className="bg-charcoal py-14 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.h2
              initial={headerFade}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.35 }}
              className="text-2xl font-extrabold text-white"
            >
              Special Offers
            </motion.h2>
            <div className="mt-1 text-sm font-semibold text-gold-light/90">
              Limited time deals on school uniforms
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-3xl border border-gold/60 bg-charcoal-light/10 px-6 py-4">
            <Timer className="h-5 w-5 text-gold" />
            <div className="flex flex-wrap items-center justify-center gap-3">
              <CountdownBox label="Days" value={days} />
              <CountdownBox label="Hours" value={hours} />
              <CountdownBox label="Mins" value={mins} />
              <CountdownBox label="Secs" value={secs} />
            </div>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          {saleItems.map((p) => (
            <OfferCard
              key={p.id}
              product={p}
              addToCart={addToCart}
              reduceMotion={reducedMotion}
            />
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Button
            className="rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
            onClick={() => {
              const el = document.querySelector("#featured-products");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            View All Offers →
          </Button>
        </div>
      </div>
    </section>
  );
}

function OfferCard({
  product,
  addToCart,
  reduceMotion,
}: {
  product: Product;
  addToCart: () => void;
  reduceMotion: boolean;
}) {
  const [size, setSize] = React.useState(product.sizes[0]);

  const cardVariants = {
    hidden: { y: 16, opacity: 0, scale: 0.95 },
    show: { y: 0, opacity: 1, scale: 1 },
  } as const;

  const onAdd = () => {
    // TODO: replace with Supabase cart mutation
    addToCart();
  };

  return (
    <motion.div
      variants={cardVariants}
      initial={reduceMotion ? "show" : "hidden"}
      transition={{ duration: 0.35 }}
    >
      <Card className="relative overflow-hidden border border-white/10 bg-white">
        <div className="absolute left-4 top-4 z-10">
          <Badge className="bg-gold text-charcoal" variant="default">
            SALE -{product.salePercent}%
          </Badge>
        </div>

        <div className="p-5">
          <div className="overflow-hidden rounded-2xl border border-charcoal-light/20 bg-off-white">
            <Image
              src={product.image}
              alt={product.name}
              width={720}
              height={520}
              className="h-44 w-full object-cover transition-transform duration-300 hover:scale-105"
              priority
            />
          </div>

          <div className="mt-3">
            <div className="inline-flex items-center rounded-full bg-gold-light px-3 py-1 text-xs font-bold text-charcoal">
              {product.school}
            </div>
          </div>

          <div className="mt-3 text-base font-extrabold text-charcoal">
            {product.name}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`h-9 rounded-full border px-3 text-sm font-semibold transition-colors ${
                  size === s
                    ? "border-gold bg-gold text-charcoal"
                    : "border-charcoal-light/60 bg-white text-charcoal-light hover:bg-charcoal-light/10"
                }`}
                aria-label={`Select size ${s}`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <div className="text-sm text-charcoal-light line-through">
              KES {product.originalPrice.toLocaleString("en-KE")}
            </div>
            <div className="text-2xl font-extrabold text-gold">
              KES {product.price.toLocaleString("en-KE")}
            </div>
          </div>

          <div className="mt-5">
            <Button
              className="w-full rounded-xl bg-gold px-4 text-charcoal hover:bg-gold/90"
              onClick={onAdd}
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

