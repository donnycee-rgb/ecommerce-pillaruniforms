/* TODO: note – existing navbar replaced with 3-row desktop layout + mega menus per spec */
"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronRight,
  GraduationCap,
  Heart,
  MapPin,
  Search,
  ShoppingBag,
  ShoppingCart,
  Store,
  Tag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { schools, categories, products } from "@/lib/dummy-data";
import { useCart } from "@/components/layout/CartContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Schools", href: "/pages/schools" },
  { label: "Shop", href: "/pages/schools" },
  { label: "Offers", href: "/pages/offers" },
  { label: "Find a Shop", href: "#find-a-shop" },
  { label: "Size Guide", href: "/pages/size-guide" },
  { label: "About", href: "/pages/about" },
] as const;

export function Navbar() {
  const reduceMotion = useReducedMotion();
  const { cartCount, bump } = useCart();

  const [activeLink, setActiveLink] = React.useState<string>("/");
  const [openMega, setOpenMega] = React.useState<null | "Schools" | "Shop" | "Offers">(null);
  const [search, setSearch] = React.useState("");
  const [searchFocused, setSearchFocused] = React.useState(false);

  const searchResults = React.useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    // TODO: replace with Supabase search
    const schoolMatches = schools
      .filter((s) => s.name.toLowerCase().includes(q))
      .slice(0, 4)
      .map((s) => ({ type: "school" as const, id: s.id, label: s.name, href: `/pages/schools/${s.slug}` }));
    const productMatches = products
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 4)
      .map((p) => ({
        type: "product" as const,
        id: p.id,
        label: p.name,
        href: `/pages/products/${p.id}`,
      }));
    return [...schoolMatches, ...productMatches];
  }, [search]);

  const prefersReduced = reduceMotion ?? false;

  const sectionTitleVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 },
  } as const;

  return (
    <header className="hidden md:flex md:flex-col md:shadow-sm">
      {/* Row 2 – utility bar */}
      <div className="border-b border-charcoal-light/10 bg-off-white">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3" aria-label="Pillars Uniform Centre">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-gold">
              <motion.div
                initial={false}
                animate={prefersReduced ? undefined : { rotate: [0, -6, 0] }}
                transition={{ duration: 0.35 }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 3h2v18H8V3Zm6 0h2v18h-2V3Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4 21h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </div>

            <div className="leading-tight">
              <div className="text-sm font-bold text-charcoal">Pillars</div>
              <div className="text-sm font-bold text-gold">Uniform Centre</div>
            </div>
          </Link>

          {/* Search with autocomplete */}
          <div className="relative w-full max-w-xl">
            <div className="flex items-center rounded-full border border-charcoal-light/40 bg-white pr-1 pl-4 shadow-sm focus-within:border-gold focus-within:ring-1 focus-within:ring-gold">
              <Search className="mr-2 h-4 w-4 text-charcoal-light" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => {
                  // small delay so links remain clickable
                  window.setTimeout(() => setSearchFocused(false), 120);
                }}
                placeholder="Search school or product e.g. Ruai Girls blouse"
                className="h-10 flex-1 border-0 bg-transparent px-0 text-sm focus-visible:ring-0"
              />
              <Button className="h-9 rounded-full bg-gold px-4 text-xs font-semibold text-charcoal hover:bg-gold/90">
                Search
              </Button>
            </div>

            {searchFocused && searchResults.length > 0 ? (
              <motion.ul
                initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-charcoal-light/30 bg-white shadow-lg"
              >
                {searchResults.map((item) => (
                  <li key={`${item.type}-${item.id}`}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between px-3 py-2 text-sm hover:bg-gold-light"
                    >
                      <span className="truncate text-charcoal">{item.label}</span>
                      <Badge
                        variant="outline"
                        className="border-gold/50 bg-gold/5 text-[10px] uppercase tracking-wide text-gold"
                      >
                        {item.type === "school" ? "School" : "Product"}
                      </Badge>
                    </Link>
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </div>

          {/* Right side icons & auth */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 lg:flex">
              <Badge
                variant="outline"
                className="border-gold/50 bg-gold/10 text-[11px] font-semibold text-gold"
              >
                <MapPin className="mr-1 h-3 w-3" />
                Rongai &amp; Ruai
              </Badge>
            </div>

            <button
              type="button"
              aria-label="Wishlist"
              className="relative rounded-full p-2 text-charcoal-light hover:bg-charcoal-light/10 hover:text-charcoal"
            >
              <Heart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-[3px] text-[9px] font-bold text-charcoal">
                0
              </span>
            </button>

            <button
              type="button"
              aria-label="Shopping cart"
              className="relative rounded-full p-2 text-charcoal-light hover:bg-charcoal-light/10 hover:text-charcoal"
            >
              <motion.div
                key={bump}
                initial={false}
                animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 0.3 }}
              >
                <ShoppingCart className="h-5 w-5" />
              </motion.div>
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-charcoal">
                  {cartCount}
                </span>
              ) : null}
            </button>

            <Button
              variant="outline"
              className="h-9 border-gold/70 bg-transparent px-4 text-xs font-semibold text-gold"
              asChild
            >
              <Link href="/pages/auth/login">Login</Link>
            </Button>
            <Button className="h-9 bg-gold px-4 text-xs font-semibold text-charcoal hover:bg-gold/90" asChild>
              <Link href="/pages/auth/register">Register</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Row 3 – main nav + mega menus */}
      <nav className="border-b border-charcoal-light/20 bg-charcoal text-sm text-charcoal-light">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-11 items-stretch gap-6">
            {navLinks.map((item) => {
              const isActive = activeLink === item.href;
              const hasMega = item.label === "Schools" || item.label === "Shop" || item.label === "Offers";

              return (
                <div
                  key={item.href}
                  className="relative flex items-stretch"
                  onMouseEnter={() => setOpenMega(hasMega ? (item.label as typeof openMega) : null)}
                  onMouseLeave={() => setOpenMega((current) => (current === item.label ? null : current))}
                >
                  <Link
                    href={item.href.startsWith("#") ? "/" : item.href}
                    className={`flex items-center px-1 text-xs font-semibold uppercase tracking-wide transition-colors ${
                      isActive ? "text-gold" : "text-off-white/80 hover:text-gold"
                    }`}
                    onClick={() => setActiveLink(item.href)}
                  >
                    <span className="relative">
                      {item.label}
                      {isActive ? (
                        <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold" />
                      ) : null}
                    </span>
                  </Link>

                  {hasMega && openMega === item.label ? (
                    <MegaMenu type={item.label as "Schools" | "Shop" | "Offers"} />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* helpers for consistent animation config */}
      <motion.span
        className="sr-only"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.25 }}
      >
        {/* section title variants kept here intentionally */}
      </motion.span>
    </header>
  );
}

type MegaType = "Schools" | "Shop" | "Offers";

interface MegaMenuProps {
  type: MegaType;
}

function MegaMenu({ type }: MegaMenuProps) {
  const reduceMotion = useReducedMotion();
  const prefersReduced = reduceMotion ?? false;

  const baseProps = {
    initial: prefersReduced ? false : { opacity: 0, y: -8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.2 },
  } as const;

  if (type === "Schools") {
    const rongai = schools.filter((s) => s.location === "Rongai");
    const ruai = schools.filter((s) => s.location === "Ruai");

    return (
      <motion.div
        {...baseProps}
        className="absolute left-0 top-full z-40 w-screen bg-charcoal text-off-white shadow-xl"
      >
        <div className="mx-auto flex max-w-6xl gap-10 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex-1 text-xs">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gold">
              Rongai Schools
            </p>
            <ul className="space-y-1">
              {rongai.map((s) => (
                <li key={s.id}>
                  <Link href={`/pages/schools/${s.slug}`} className="flex items-center gap-1 hover:text-gold">
                    <GraduationCap className="h-3 w-3 text-gold" />
                    <span>{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-4 mb-2 text-[11px] font-semibold uppercase tracking-wide text-gold">Ruai Schools</p>
            <ul className="space-y-1">
              {ruai.map((s) => (
                <li key={s.id}>
                  <Link href={`/pages/schools/${s.slug}`} className="flex items-center gap-1 hover:text-gold">
                    <GraduationCap className="h-3 w-3 text-gold" />
                    <span>{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden flex-1 flex-col justify-between rounded-2xl bg-charcoal-light/40 p-4 sm:flex">
            <div>
              <p className="text-xs font-semibold text-gold">Featured school</p>
              <p className="mt-1 text-sm font-bold text-off-white">
                Your child&apos;s uniform, ready for opening day.
              </p>
            </div>
            <Button
              asChild
              className="mt-4 h-9 w-full rounded-full bg-gold text-xs font-semibold text-charcoal hover:bg-gold/90"
            >
              <Link href="/pages/schools">View All Schools →</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  if (type === "Shop") {
    const saleProducts = products.filter((p) => p.isOnSale).slice(0, 2);
    const firstCategories = categories.slice(0, 6);

    return (
      <motion.div
        {...baseProps}
        className="absolute left-0 top-full z-40 w-screen bg-charcoal text-off-white shadow-xl"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="space-y-2 text-xs">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">
              Shop by Category
            </p>
            <div className="grid grid-cols-2 gap-2">
              {firstCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href="/pages/schools"
                  className="flex flex-col rounded-xl bg-charcoal-light/50 px-3 py-2 text-[11px] hover:bg-charcoal-light/30"
                >
                  <span className="font-semibold text-off-white">{cat.name}</span>
                  <span className="text-[10px] text-gold/80">{cat.itemCount} items</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">
              Term 2 Sale Picks
            </p>
            <div className="space-y-2">
              {saleProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/pages/products/${p.id}`}
                  className="flex items-center justify-between rounded-xl bg-charcoal-light/50 px-3 py-2 text-[11px] hover:bg-charcoal-light/30"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-off-white">{p.name}</p>
                    <p className="mt-0.5 text-[10px] text-gold/80">
                      KES {p.price.toLocaleString("en-KE")} · {p.schoolName}
                    </p>
                  </div>
                  <Badge className="ml-2 bg-gold text-[10px] font-bold text-charcoal">{p.salePercent}% OFF</Badge>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">
              New Arrivals &amp; Offers
            </p>
            <Link href="/pages/schools" className="flex items-center gap-2 text-off-white hover:text-gold">
              <ShoppingBag className="h-3 w-3 text-gold" />
              <span>New Arrivals</span>
            </Link>
            <Link href="/pages/offers" className="flex items-center gap-2 text-off-white hover:text-gold">
              <Tag className="h-3 w-3 text-gold" />
              <span>On Sale</span>
            </Link>
            <div className="mt-3 rounded-2xl bg-gold-light/10 p-3 text-[11px] text-off-white">
              <p className="font-semibold text-gold">Term 2 Sale — Up to 30% off</p>
              <p className="mt-1 text-[10px] text-off-white/80">
                Save on complete sets for Ruai, Rongai and nearby schools before opening day.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      {...baseProps}
      className="absolute left-0 top-full z-40 w-64 rounded-b-2xl bg-charcoal text-off-white shadow-xl"
    >
      <div className="space-y-1 px-4 py-4 text-xs">
        <Link
          href="/pages/offers"
          className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-charcoal-light/60"
        >
          <span>Current Deals</span>
          <ChevronRight className="h-3 w-3 text-gold" />
        </Link>
        <Link
          href="/pages/offers"
          className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-charcoal-light/60"
        >
          <span>Flash Sales</span>
          <ChevronRight className="h-3 w-3 text-gold" />
        </Link>
        <Link
          href="/pages/offers"
          className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-charcoal-light/60"
        >
          <span>Bundle Offers</span>
          <ChevronRight className="h-3 w-3 text-gold" />
        </Link>
        <Link
          href="/pages/offers"
          className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-charcoal-light/60"
        >
          <span>School Packages</span>
          <Store className="h-3 w-3 text-gold" />
        </Link>
      </div>
    </motion.div>
  );
}

