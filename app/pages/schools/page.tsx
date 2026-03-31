"use client";

import * as React from "react";
import Link from "next/link";

import { Sidebar } from "@/components/layout/Sidebar";
import { schools } from "@/lib/dummy-data";

export default function SchoolsPage() {
  // TODO: replace with Supabase fetch
  const data = schools;
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  return (
    <div className="mx-auto flex max-w-6xl gap-6 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <Sidebar isOpenMobile={mobileFiltersOpen} onCloseMobile={() => setMobileFiltersOpen(false)} />

      <section className="flex-1">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-charcoal">Schools in Nairobi</h1>
            <p className="text-sm text-charcoal-light">
              Showing {data.length} schools stocked by Pillars Uniform Centre.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal-light/40 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal-light shadow-sm hover:border-gold hover:text-charcoal lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            Filters
          </button>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal-light/20 bg-white px-3 py-2 text-xs text-charcoal-light">
          <p>Showing {data.length} schools</p>
          <div className="flex items-center gap-2">
            <label className="text-[11px] font-semibold uppercase tracking-wide">Sort by</label>
            <select className="h-8 rounded-full border border-charcoal-light/40 bg-off-white px-3 text-xs">
              <option>A–Z</option>
              <option>Most Items</option>
              <option>Location</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((school) => (
            <article
              key={school.id}
              className="flex flex-col justify-between rounded-2xl border border-charcoal-light/30 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
            >
              <div>
                <div className="mb-2 inline-flex rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold">
                  {school.level}
                </div>
                <h2 className="text-sm font-bold text-charcoal">{school.name}</h2>
                <p className="mt-1 text-xs text-charcoal-light">
                  {school.location} · {school.itemCount} uniform items
                </p>
                <p className="mt-2 line-clamp-3 text-xs text-charcoal-light/90">{school.description}</p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <Link
                  href={`/pages/schools/${school.slug}`}
                  className="text-xs font-semibold text-gold hover:text-gold/90"
                >
                  Shop Uniforms →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-charcoal-light">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal-light/30 bg-white text-charcoal hover:border-gold"
          >
            1
          </button>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal-light/20 bg-off-white text-charcoal-light hover:border-gold"
          >
            2
          </button>
          <span className="px-1">…</span>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal-light/20 bg-off-white text-charcoal-light hover:border-gold"
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}

