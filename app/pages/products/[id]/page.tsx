"use client";

import * as React from "react";
import Link from "next/link";

import { products, schools } from "@/lib/dummy-data";

interface Params {
  id: string;
}

export default function ProductDetailPage({ params }: { params: Params }) {
  // TODO: replace with Supabase fetch
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-xl font-bold text-charcoal">Product not found</h1>
        <p className="mt-2 text-sm text-charcoal-light">
          We couldn&apos;t find this uniform item. Please return to the school catalogue.
        </p>
        <Link href="/pages/schools" className="mt-4 inline-block text-sm font-semibold text-gold">
          Back to schools →
        </Link>
      </main>
    );
  }

  const school = schools.find((s) => s.id === product.schoolId);

  return (
    <main className="bg-off-white pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav className="text-xs text-charcoal-light">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>{" "}
          &gt;{" "}
          <Link href="/pages/schools" className="hover:text-gold">
            Schools
          </Link>{" "}
          &gt;{" "}
          {school ? (
            <Link href={`/pages/schools/${school.slug}`} className="hover:text-gold">
              {school.name}
            </Link>
          ) : (
            <span>School</span>
          )}{" "}
          &gt; <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="mt-4 grid gap-6 lg:grid-cols-[1.6fr,1.2fr]">
          <section className="rounded-2xl border border-charcoal-light/20 bg-white p-4">
            <div className="aspect-[4/3] w-full rounded-xl bg-gold-light/60" />
            <div className="mt-3 grid grid-cols-4 gap-2">
              {product.images.slice(0, 4).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="h-16 rounded-lg border border-charcoal-light/30 bg-gold-light/40"
                />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-charcoal-light/20 bg-white p-5">
            {school ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold text-charcoal">
                {school.name}
              </div>
            ) : null}
            <h1 className="mt-3 text-xl font-extrabold text-charcoal">{product.name}</h1>
            <p className="mt-1 text-xs text-charcoal-light">
              {product.gender} · {product.level} · {product.category.replaceAll("-", " ")}
            </p>

            <div className="mt-3 flex items-baseline gap-3">
              {product.isOnSale ? (
                <span className="text-sm text-charcoal-light line-through">
                  KES {product.originalPrice.toLocaleString("en-KE")}
                </span>
              ) : null}
              <span className="text-2xl font-extrabold text-charcoal">
                KES {product.price.toLocaleString("en-KE")}
              </span>
              {product.isOnSale ? (
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-charcoal">
                  SALE -{product.salePercent}%
                </span>
              ) : null}
            </div>

            <p className="mt-3 text-sm text-charcoal-light/90">{product.description}</p>

            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-light">Sizes</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="rounded-full border border-charcoal-light/40 bg-off-white px-3 py-1 font-semibold text-charcoal-light hover:border-gold hover:bg-gold-light hover:text-charcoal"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className="h-11 rounded-xl bg-gold text-sm font-semibold text-charcoal hover:bg-gold/90"
              >
                Add to Cart
              </button>
              <button
                type="button"
                className="h-11 rounded-xl border border-gold text-sm font-semibold text-gold hover:bg-gold-light"
              >
                Add to Wishlist
              </button>
            </div>

            <div className="mt-5 space-y-2 rounded-xl bg-gold-light/70 p-3 text-xs text-charcoal">
              <p className="font-semibold">Delivery options within Nairobi</p>
              <p>🏪 Walk-in Pickup — Free</p>
              <p>🏠 Home Delivery — KES 200</p>
              <p>🏫 School Delivery — Free over KES 2,000</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

