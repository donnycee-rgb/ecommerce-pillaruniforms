"use client";

import * as React from "react";
import Link from "next/link";
import { GraduationCap, Heart, Home, ShoppingCart, Tag } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useCart } from "@/components/layout/CartContext";

interface TabConfig {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const tabs: TabConfig[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Schools", href: "/pages/schools", icon: GraduationCap },
  { label: "Cart", href: "/pages/cart", icon: ShoppingCart },
  { label: "Saved", href: "/pages/wishlist", icon: Heart },
  { label: "Offers", href: "/pages/offers", icon: Tag },
];

export function BottomNav() {
  const { cartCount, bump } = useCart();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = React.useState<string>("/");

  const prefersReduced = reduceMotion ?? false;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center bg-transparent md:hidden">
      <div className="relative w-full max-w-md px-4 pb-3">
        {/* Arch background with notch */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16">
          <div className="h-full bg-white shadow-[0_-6px_18px_rgba(31,41,55,0.18)]">
            <div
              className="h-full w-full"
              style={{
                clipPath:
                  "path('M0,0 H100 C60,0 55,32 50,32 C45,32 40,0 0,0 Z')",
              }}
            />
          </div>
        </div>

        <div className="relative z-10 flex h-14 items-center justify-between rounded-2xl border-t border-gold-light/70 bg-white px-4 shadow-[0_-4px_14px_rgba(31,41,55,0.12)]">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const isCart = tab.label === "Cart";
            const isActive = active === tab.href;

            if (isCart) {
              return (
                <div key={tab.href} className="flex flex-1 justify-center">
                  <motion.div
                    className="relative -translate-y-3"
                    animate={
                      prefersReduced
                        ? { y: -12 }
                        : { y: [0, -6, 0] }
                    }
                    transition={{ duration: 0.5, repeat: prefersReduced ? 0 : Infinity, repeatDelay: 6 }}
                  >
                    <Link
                      href={tab.href}
                      className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-charcoal shadow-lg"
                      onClick={() => setActive(tab.href)}
                      aria-label="Cart"
                    >
                      <motion.div
                        key={bump}
                        initial={false}
                        animate={prefersReduced ? undefined : { scale: [1, 1.06, 1] }}
                        transition={{ duration: 0.35 }}
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>
                      {cartCount > 0 ? (
                        <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-charcoal">
                          {cartCount}
                        </span>
                      ) : null}
                    </Link>
                  </motion.div>
                </div>
              );
            }

            const justify = index === 0 ? "justify-start" : index === tabs.length - 1 ? "justify-end" : "justify-center";

            return (
              <div key={tab.href} className={`flex flex-1 ${justify}`}>
                <Link
                  href={tab.href}
                  onClick={() => setActive(tab.href)}
                  className="flex flex-col items-center gap-0.5"
                >
                  <Icon
                    className={`h-5 w-5 ${
                      isActive ? "text-gold" : "text-charcoal-light"
                    } transition-colors`}
                  />
                  <span
                    className={`text-[10px] font-semibold ${
                      isActive ? "text-gold" : "text-charcoal-light"
                    } transition-colors`}
                  >
                    {tab.label}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

