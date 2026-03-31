 "use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { Topbar } from "@/components/layout/Topbar";
import { Navbar } from "@/components/layout/Navbar";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";

import { Hero } from "@/components/sections/Hero";
import { FeaturedSchools } from "@/components/sections/FeaturedSchools";
import { ShopByCategory } from "@/components/sections/ShopByCategory";
import { SpecialOffers } from "@/components/sections/SpecialOffers";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Testimonials } from "@/components/sections/Testimonials";

export default function LandingPage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.35 }}
      className="min-h-screen bg-off-white"
    >
      <Topbar />
      <MobileTopBar />
      <Navbar />
      <main className="pb-20 md:pb-0">
        <Hero />
        <FeaturedSchools />
        <ShopByCategory />
        <SpecialOffers />
        <FeaturedProducts />
        <Testimonials />
      </main>
      <BottomNav />
      <Footer />
    </motion.div>
  );
}
