"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface SidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ isOpenMobile, onCloseMobile }: SidebarProps) {
  const reduceMotion = useReducedMotion();
  const prefersReduced = reduceMotion ?? false;

  const content = (
    <div className="flex h-full flex-col gap-6 bg-off-white px-4 py-5 lg:px-0 lg:py-0">
      {/* TODO: replace all filter uses with useFilters hook hooked to URL params */}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Search</div>
        <input
          className="mt-2 h-9 w-full rounded-lg border border-charcoal-light/40 bg-white px-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder="Search within results"
        />
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">School Level</p>
        <div className="mt-2 space-y-1 text-sm text-charcoal-light">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gold" />
            <span>Primary</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gold" />
            <span>Secondary</span>
          </label>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Gender</p>
        <div className="mt-2 space-y-1 text-sm text-charcoal-light">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gold" />
            <span>Boys</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gold" />
            <span>Girls</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-gold" />
            <span>Unisex</span>
          </label>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Category</p>
        <div className="mt-2 space-y-1 text-sm text-charcoal-light">
          {[
            "Shirts & Blouses",
            "Trousers & Skirts",
            "Sweaters & Cardigans",
            "Ties & Accessories",
            "Sports Kits",
            "School Bags",
          ].map((label) => (
            <label key={label} className="flex items-center gap-2">
              <input type="checkbox" className="accent-gold" />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Price Range</p>
        <div className="mt-3 space-y-2 text-xs text-charcoal-light">
          <input type="range" min={0} max={5000} className="w-full accent-gold" />
          <input type="range" min={0} max={5000} className="w-full accent-gold" />
          <p className="text-[11px]">KES 500 — KES 2,000</p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Size</p>
        <div className="mt-2 grid grid-cols-5 gap-2 text-xs">
          {["2", "3", "4", "5", "6", "8", "10", "12", "14", "XS", "S", "M", "L", "XL"].map((size) => (
            <button
              key={size}
              type="button"
              className="rounded-full border border-charcoal-light/40 bg-white px-2 py-1 font-semibold text-charcoal-light hover:border-gold hover:bg-gold-light hover:text-charcoal"
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Rating</p>
        <div className="mt-2 space-y-1 text-xs text-charcoal-light">
          {["⭐⭐⭐⭐⭐ and above", "⭐⭐⭐⭐ and above", "⭐⭐⭐ and above"].map((label) => (
            <button
              key={label}
              type="button"
              className="block w-full rounded-full border border-charcoal-light/40 bg-white px-3 py-1.5 text-left hover:border-gold hover:bg-gold-light hover:text-charcoal"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <Button className="flex-1 bg-gold text-charcoal hover:bg-gold/90">Apply Filters</Button>
        <button
          type="button"
          className="text-xs font-semibold text-charcoal-light underline-offset-2 hover:text-charcoal hover:underline"
        >
          Clear All
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-24 hidden h-[calc(100vh-6rem)] w-64 shrink-0 border-r border-charcoal-light/20 bg-off-white px-4 py-6 lg:block">
        {content}
      </aside>

      {/* Mobile drawer */}
      {isOpenMobile ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={onCloseMobile}
            className="absolute inset-0 bg-charcoal/40"
          />
          <motion.aside
            initial={reduceMotion ? false : { x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ duration: 0.25 }}
            className="relative h-full w-64 bg-off-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal-light/20 px-4 py-3">
              <p className="text-sm font-semibold text-charcoal">Filters</p>
              <button
                type="button"
                aria-label="Close filters"
                onClick={onCloseMobile}
                className="rounded-full p-1 text-charcoal-light hover:bg-charcoal-light/10 hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {content}
          </motion.aside>
        </div>
      ) : null}
    </>
  );
}

