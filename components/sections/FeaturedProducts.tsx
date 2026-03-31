"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";

import { products, type Product } from "@/lib/dummy-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCart } from "@/components/layout/CartContext";

type FilterTab = "All" | "Primary" | "Secondary" | "Boys" | "Girls";

const tabs: FilterTab[] = ["All", "Primary", "Secondary", "Boys", "Girls"];

function matchesTab(p: Product, tab: FilterTab) {
  if (tab === "All") return true;
  if (tab === "Primary") return p.level === "Primary";
  if (tab === "Secondary") return p.level === "Secondary";
  if (tab === "Boys") return p.gender === "Boys";
  if (tab === "Girls") return p.gender === "Girls";
  return true;
}

type ProductCardVariants = {
  hidden: { y: number; opacity: number; scale: number };
  show: { y: number; opacity: number; scale: number };
};

export function FeaturedProducts() {
  const reduceMotion = useReducedMotion();
  const reducedMotion = reduceMotion ?? false;
  const { addToCart } = useCart();

  // TODO: replace with Supabase fetch
  const data = products;

  const [tab, setTab] = React.useState<FilterTab>("All");

  const filtered = React.useMemo(
    () => data.filter((p) => matchesTab(p, tab)),
    [data, tab],
  );

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  } as const;

  const itemVariants: ProductCardVariants = {
    hidden: { y: 18, opacity: 0, scale: 0.98 },
    show: { y: 0, opacity: 1, scale: 1 },
  };

  return (
    <section id="featured-products" className="bg-off-white py-14 text-charcoal-light">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <motion.h2
            className="text-2xl font-extrabold text-charcoal"
            initial={reducedMotion ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.35 }}
          >
            Trending Uniforms
          </motion.h2>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product filters">
            {tabs.map((t) => {
              const isActive = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTab(t)}
                  className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-gold text-charcoal"
                      : "border border-charcoal-light/40 bg-white text-charcoal-light hover:border-gold hover:text-charcoal"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={tab}
              layout
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  addToCart={addToCart}
                  reduceMotion={reducedMotion}
                  itemVariants={itemVariants}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Button
            className="rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"
            onClick={() => {
              const el = document.querySelector("#schools");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            View All Products →
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  addToCart,
  reduceMotion,
  itemVariants,
}: {
  product: Product;
  addToCart: () => void;
  reduceMotion: boolean;
  itemVariants: ProductCardVariants;
}) {
  const [size, setSize] = React.useState(product.sizes[0]);
  const [hearted, setHearted] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  const onAdd = () => {
    // TODO: replace with Supabase cart mutation
    addToCart();
  };

  const heartPop = reduceMotion
    ? { scale: 1 }
    : { scale: [1, 1.35, 1], transition: { duration: 0.25 } };

  return (
    <motion.div
      variants={itemVariants}
      initial={reduceMotion ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="group"
      layout
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Card className="overflow-hidden transition-colors duration-300 hover:border-gold">
        <div className="relative">
          <div className="overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              width={720}
              height={520}
              className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
              priority={false}
            />
          </div>

          <button
            type="button"
            aria-label="Add to wishlist"
            onClick={() => setHearted((h) => !h)}
            className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-charcoal-light shadow-sm hover:bg-gold hover:text-charcoal"
          >
            <motion.div animate={hearted ? heartPop : { scale: 1 }} whileTap={{ scale: 0.95 }}>
              <Heart
                className="h-4 w-4"
                fill={hearted ? "#C9A84C" : "none"}
                color={hearted ? "#C9A84C" : "currentColor"}
              />
            </motion.div>
          </button>

          {product.isOnSale ? (
            <div className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-charcoal">
              SALE -{product.salePercent}%
            </div>
          ) : null}
        </div>

        <div className="p-5">
          <Badge variant="default">
            {product.school}
          </Badge>

          <div className="mt-3 text-base font-extrabold text-charcoal">
            {product.name}
          </div>
          <div className="mt-1 text-sm font-semibold text-charcoal-light">
            {product.category.replaceAll("-", " ")}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 text-gold fill-gold" />
              ))}
            </div>
            <div className="text-sm font-semibold text-charcoal-light">
              ({product.reviews})
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const isSelected = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`h-9 rounded-full border px-3 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "border-gold bg-gold text-charcoal"
                      : "border-charcoal-light/40 bg-white text-charcoal-light hover:border-gold hover:text-charcoal"
                  }`}
                  aria-label={`Select size ${s}`}
                >
                  {s}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            {product.isOnSale ? (
              <div className="text-sm text-charcoal-light line-through">
                KES {product.originalPrice.toLocaleString("en-KE")}
              </div>
            ) : null}
            <div className={`text-2xl font-extrabold ${product.isOnSale ? "text-gold" : "text-charcoal"}`}>
              KES {product.price.toLocaleString("en-KE")}
            </div>
          </div>

          <div className="mt-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: reduceMotion ? 1 : hovered ? 1 : 0,
                y: reduceMotion ? 0 : hovered ? 0 : 10,
              }}
              transition={{ duration: 0.22 }}
              className="h-11"
            >
              <Button
                className="h-11 w-full rounded-xl bg-gold px-4 text-charcoal hover:bg-gold/90"
                onClick={onAdd}
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            </motion.div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

