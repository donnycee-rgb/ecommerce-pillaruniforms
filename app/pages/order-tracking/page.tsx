"use client";

import * as React from "react";

import { orders } from "@/lib/dummy-data";

export default function OrderTrackingPage() {
  const [query, setQuery] = React.useState("");
  const [foundId, setFoundId] = React.useState<string | null>(null);

  // TODO: replace with Supabase fetch
  const order = orders.find((o) => o.orderNumber === query) || orders[0];

  return (
    <main className="bg-off-white pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 lg:px-8">
        <h1 className="text-xl font-extrabold text-charcoal">Track your order</h1>
        <p className="mt-1 text-xs text-charcoal-light">
          Enter your Pillars order number to see live status and delivery details.
        </p>

        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setFoundId(order.id);
          }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 flex-1 rounded-lg border border-charcoal-light/40 bg-white px-3 text-xs outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            placeholder="e.g. PUC-2024-0042"
          />
          <button
            type="submit"
            className="h-9 rounded-full bg-gold px-4 text-xs font-semibold text-charcoal hover:bg-gold/90"
          >
            Check
          </button>
        </form>

        {foundId ? (
          <section className="mt-6 space-y-3 rounded-2xl border border-charcoal-light/20 bg-white p-4">
            <p className="text-sm font-semibold text-charcoal">Order {order.orderNumber}</p>
            <p className="text-xs text-charcoal-light">
              {order.customerName} · {order.customerPhone} · {order.school}
            </p>
            <p className="text-xs text-charcoal-light">
              Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString("en-KE")}
            </p>
            <div className="mt-3 text-xs text-charcoal">
              <p className="font-semibold">Status: {order.status}</p>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}

