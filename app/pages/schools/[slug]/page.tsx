"use client";

import * as React from "react";
import Link from "next/link";

import { Sidebar } from "@/components/layout/Sidebar";
import { products, schools } from "@/lib/dummy-data";

interface Params {
  slug: string;
}

export default function SchoolStorePage({ params }: { params: Params }) {
  // TODO: replace with Supabase fetch
  const school = schools.find((s) => s.slug === params.slug);
  const data = products.filter((p) => p.schoolSlug === params.slug);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  if (!school) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-xl font-bold text-charcoal">School not found</h1>
        <p className="mt-2 text-sm text-charcoal-light">
          We couldn&apos;t find this school in the Pillars catalogue. Please check the link from the schools page.
        </p>
        <Link href="/pages/schools" className="mt-4 inline-block text-sm font-semibold text-gold">
          Back to all schools →
        </Link>
      </main>
    );
  }

  return (
    <div className="bg-off-white pb-20">
      <section className="bg-charcoal text-off-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-wide text-gold-light/80">Pillars Uniform Centre</p>
          <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold">
            Viewing uniforms for {school.name}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-off-white">{school.name}</h1>
          <p className="mt-1 text-sm text-gold-light/90">
            {school.level} · {school.location} · {school.itemCount} approved uniform items
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <Sidebar isOpenMobile={mobileFiltersOpen} onCloseMobile={() => setMobileFiltersOpen(false)} />

        <section className="flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-light px-3 py-1 text-[11px] font-semibold text-charcoal">
              {school.level} uniforms for {school.name}
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal-light/40 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal-light shadow-sm hover:border-gold hover:text-charcoal lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              Filter
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal-light/20 bg-white px-3 py-2 text-xs text-charcoal-light">
            <div className="flex flex-wrap gap-2">
              {["All", "Shirts", "Trousers", "Sweaters", "Sports Kit", "Accessories"].map((label) => (
                <button
                  key={label}
                  type="button"
                  className="rounded-full bg-off-white px-3 py-1 font-semibold text-charcoal-light hover:bg-gold-light hover:text-charcoal"
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-wide">Sort</label>
              <select className="h-8 rounded-full border border-charcoal-light/40 bg-off-white px-3 text-xs">
                <option>Price low–high</option>
                <option>Price high–low</option>
                <option>Newest</option>
                <option>Popular</option>
              </select>
            </div>
          </div>

          {data.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-charcoal-light/40 bg-white px-4 py-8 text-center text-sm text-charcoal-light">
              No uniforms match the selected filters for {school.name}. Try clearing filters or checking another school.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col rounded-2xl border border-charcoal-light/30 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
                >
                  <p className="text-xs font-semibold text-charcoal-light">
                    {product.category.replaceAll("-", " ")}
                  </p>
                  <h2 className="mt-1 text-sm font-bold text-charcoal">{product.name}</h2>
                  <p className="mt-1 text-xs text-charcoal-light">
                    From KES {product.price.toLocaleString("en-KE")}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs text-charcoal-light/90">{product.description}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <Link
                      href={`/pages/products/${product.id}`}
                      className="text-xs font-semibold text-gold hover:text-gold/90"
                    >
                      View Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

