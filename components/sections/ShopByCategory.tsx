"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Book,
  Briefcase,
  Dumbbell,
  Shirt,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import { categories, type Category } from "@/lib/dummy-data";
import { Card } from "@/components/ui/card";

const iconMap: Record<Category["icon"], React.ComponentType<{ className?: string }>> = {
  Shirt,
  Briefcase,
  Book,
  Sparkles,
  Dumbbell,
  ShoppingBag,
};

export function ShopByCategory() {
  const reduceMotion = useReducedMotion();

  // TODO: replace with Supabase fetch
  const data = categories;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  } as const;

  const item = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1 },
  } as const;

  return (
    <section id="shop" className="bg-gold-light py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={reduceMotion ? false : { y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.35 }}
          className="text-center text-2xl font-extrabold text-charcoal"
        >
          Shop by Category
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {data.map((cat) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.div key={cat.slug} variants={item}>
                <Card className="group h-full border border-charcoal-light/50 bg-white transition-colors duration-300 hover:border-gold hover:bg-charcoal">
                  <a
                    href="#"
                    className="flex h-full flex-col justify-between rounded-2xl p-5 transition-colors"
                    aria-label={`Shop ${cat.name}`}
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="rounded-2xl bg-gold/15 p-3 transition-colors group-hover:bg-gold/10">
                        <Icon className="h-8 w-8 text-gold transition-colors duration-300 group-hover:text-gold" />
                      </div>
                      <div className="text-sm font-bold text-charcoal-light group-hover:text-gold">
                        {cat.itemCount} items
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="text-lg font-extrabold text-charcoal transition-colors group-hover:text-gold">
                        {cat.name}
                      </div>
                    </div>
                  </a>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

