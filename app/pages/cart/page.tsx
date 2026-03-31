"use client";

import * as React from "react";
import Link from "next/link";

import { useCart } from "@/components/layout/CartContext";

export default function CartPage() {
  const { cartCount } = useCart();

  const hasItems = cartCount > 0;

  return (
    <main className="bg-off-white pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <h1 className="text-xl font-extrabold text-charcoal">Your Cart ({cartCount} items)</h1>

        {hasItems ? (
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.2fr)]">
            <section className="space-y-4 rounded-2xl border border-charcoal-light/20 bg-white p-4">
              <p className="text-sm text-charcoal-light">
                Items you add from the school catalogues will appear here ready for checkout.
              </p>
              <Link href="/pages/schools" className="text-xs font-semibold text-gold hover:text-gold/90">
                Continue Shopping ←
              </Link>
            </section>

            <aside className="space-y-3 rounded-2xl border border-charcoal-light/20 bg-white p-4">
              <h2 className="text-sm font-semibold text-charcoal">Order Summary</h2>
              <div className="space-y-1 text-xs text-charcoal-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>KES 0</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>To be calculated</span>
                </div>
                <div className="flex justify-between font-semibold text-charcoal">
                  <span>Total</span>
                  <span>KES 0</span>
                </div>
              </div>
              <button
                type="button"
                className="mt-3 h-10 w-full rounded-full bg-gold text-sm font-semibold text-charcoal hover:bg-gold/90"
              >
                Proceed to Checkout
              </button>
            </aside>
          </div>
        ) : (
          <section className="mt-5 rounded-2xl border border-dashed border-charcoal-light/40 bg-white px-4 py-10 text-center">
            <p className="text-sm font-semibold text-charcoal">Your cart is empty</p>
            <p className="mt-1 text-xs text-charcoal-light">
              Start by selecting a school, then pick uniforms in the correct sizes for your child.
            </p>
            <Link
              href="/pages/schools"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-gold px-6 py-2 text-sm font-semibold text-charcoal hover:bg-gold/90"
            >
              Start Shopping
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}

