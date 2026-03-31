"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { schools, products } from "@/lib/dummy-data";
import { CircleDollarSign, RotateCcw, Star, Truck } from "lucide-react";

const gold = "#C9A84C";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = React.useState("");
  const [focused, setFocused] = React.useState(false);

  const featuredProduct = products[0];

  const popular = (
    [
    schools.find((s) => s.slug === "ruai-girls-high-school"),
    schools.find((s) => s.slug === "rongai-academy"),
    schools.find((s) => s.slug === "light-academy-rongai"),
    ] as Array<(typeof schools)[number] | undefined>
  ).filter((s): s is (typeof schools)[number] => Boolean(s));

  const onPopularClick = (schoolName: string) => {
    setQuery(schoolName);
    const el = document.querySelector("#schools");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const focusGlow = focused && !reduceMotion
    ? { boxShadow: "0 0 0 6px rgba(201, 168, 76, 0.18)" }
    : {};

  return (
    <section
      id="home"
      className="relative min-h-screen bg-charcoal overflow-hidden"
      aria-label="Pillars Uniform Centre landing"
    >
      <div className="absolute inset-0 -z-10">
        {/* Diagonal geometric texture */}
        <svg
          viewBox="0 0 800 800"
          className="h-full w-full opacity-5"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="pillars-diagonal"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(25)"
            >
              <path
                d="M0 0 L0 80"
                stroke={gold}
                strokeWidth="2"
                strokeOpacity="0.08"
              />
              <path
                d="M0 40 L80 40"
                stroke={gold}
                strokeWidth="2"
                strokeOpacity="0.06"
              />
            </pattern>
          </defs>
          <rect width="800" height="800" fill="url(#pillars-diagonal)" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid gap-10 pb-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            className="space-y-5"
            initial={reduceMotion ? false : { x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            <motion.div
              initial={reduceMotion ? false : { x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              <Badge className="bg-gold text-charcoal" variant="default">
                50+ Nairobi Schools
              </Badge>
            </motion.div>

            <h1 className="text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">
              <span className="block">Your Child&apos;s School</span>
              <span className="block">
                Uniform, <span className="text-gold">Sorted.</span>
              </span>
            </h1>

            <motion.p
              className="max-w-xl text-base text-white/85"
              initial={reduceMotion ? false : { x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.12 }}
            >
              Shop quality uniforms for primary and secondary schools across
              Rongai, Ruai and Nairobi. Order online, pay via M-Pesa, and get
              it delivered to your area.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.18 }}
            >
              <div className="flex gap-2">
                <motion.div
                  animate={focusGlow}
                  transition={{ duration: 0.2 }}
                  className="flex-1"
                >
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search your school e.g. Ruai Girls..."
                    className="h-12 bg-white/95"
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                  />
                </motion.div>
                <Button
                  className="h-12 rounded-full px-6"
                  onClick={() => {
                    const el = document.querySelector("#schools");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  Search
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-2"
              initial={reduceMotion ? false : { x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.24 }}
            >
              {popular.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => onPopularClick(s.name)}
                  className="rounded-full border border-gold/50 bg-charcoal-light/10 px-4 py-2 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-charcoal"
                >
                  {s.name.split(" ").slice(0, 2).join(" ")}
                </button>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={reduceMotion ? false : { x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.28 }}
            >
              <Button
                className="h-12 rounded-full px-7"
                onClick={() => {
                  const el = document.querySelector("#shop");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Shop Now
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-full border-gold/70 px-7 text-gold"
                onClick={() => {
                  const el = document.querySelector("#schools");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Browse Schools
              </Button>
            </motion.div>

            <motion.div
              className="grid gap-3 sm:grid-cols-3"
              initial={reduceMotion ? false : { x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.34 }}
            >
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-charcoal-light/10 px-4 py-3">
                <CircleDollarSign className="h-5 w-5 text-gold" />
                <div className="text-sm font-semibold">M-Pesa Accepted</div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-charcoal-light/10 px-4 py-3">
                <Truck className="h-5 w-5 text-gold" />
                <div className="text-sm font-semibold">Free School Delivery</div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-charcoal-light/10 px-4 py-3">
                <RotateCcw className="h-5 w-5 text-gold" />
                <div className="text-sm font-semibold">Easy Returns</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative lg:pt-6"
            initial={reduceMotion ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            <div className="pointer-events-none absolute left-1/2 top-14 h-72 w-72 -translate-x-1/2 rounded-full bg-gold opacity-10" />

            <motion.div
              initial={reduceMotion ? false : { y: 10, opacity: 0 }}
              animate={
                reduceMotion
                  ? { y: 0, opacity: 1 }
                  : { y: [0, -12, 0], opacity: 1 }
              }
              transition={{ duration: 2.2, repeat: reduceMotion ? 0 : Infinity }}
              className="relative mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-white/95 p-5 shadow-xl"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="rounded-full bg-gold/15 px-4 py-2 text-sm font-bold text-charcoal">
                  {featuredProduct.school}
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-charcoal-light/20">
                <Image
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  width={720}
                  height={520}
                  className="h-60 w-full object-cover transition-transform duration-300 hover:scale-105"
                  priority
                />
              </div>

              <div className="mt-4 space-y-2">
                <div className="text-sm font-semibold text-charcoal">
                  {featuredProduct.name}
                </div>
                <div className="flex items-baseline gap-3">
                  {featuredProduct.isOnSale ? (
                    <div className="text-sm text-charcoal-light line-through">
                      KES {featuredProduct.originalPrice.toLocaleString("en-KE")}
                    </div>
                  ) : null}
                  <div className="text-2xl font-extrabold text-charcoal">
                    KES {featuredProduct.price.toLocaleString("en-KE")}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-gold-light/60 px-4 py-3">
                  <div className="text-sm font-semibold text-charcoal">
                    Term-ready fit
                  </div>
                  <Button
                    className="h-10 rounded-full px-5"
                    onClick={() => {
                      const el = document.querySelector("#featured-products");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

