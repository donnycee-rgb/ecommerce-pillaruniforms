"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, MapPin, ShoppingBag } from "lucide-react";

import { schools, type School } from "@/lib/dummy-data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const schoolLevelBadge = (level: School["level"]) =>
  level === "Primary"
    ? "bg-gold/20 text-gold border border-gold/40"
    : "bg-charcoal text-gold border border-gold/40";

export function FeaturedSchools() {
  const reduceMotion = useReducedMotion();

  // TODO: replace with Supabase fetch
  const data = schools;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true },
    [Autoplay({ delay: 2500, stopOnInteraction: false })],
  );

  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);

  React.useEffect(() => {
    if (!emblaApi) return;

    const update = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };

    update();
    emblaApi.on("select", update);
    emblaApi.on("reInit", update);
    return () => {
      emblaApi.off("select", update);
      emblaApi.off("reInit", update);
    };
  }, [emblaApi]);

  const onPrev = () => emblaApi?.scrollPrev();
  const onNext = () => emblaApi?.scrollNext();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  } as const;

  const item = {
    hidden: { y: 18, opacity: 0 },
    show: { y: 0, opacity: 1 },
  } as const;

  return (
    <section id="schools" className="bg-off-white py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <motion.h2
            initial={reduceMotion ? false : { y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.35 }}
            className="text-2xl font-extrabold text-charcoal"
          >
            Popular Schools
          </motion.h2>
          <a
            href="#"
            className="text-sm font-semibold text-gold hover:text-gold/90"
          >
            View All Schools →
          </a>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-4 pb-2">
                {data.map((school) => (
                  <motion.div
                    key={school.slug}
                    variants={item}
                    className="w-[280px] flex-[0_0_auto]"
                  >
                    <Card className="h-full border border-charcoal-light/40 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl">
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-charcoal font-extrabold">
                            {school.name
                              .split(" ")
                              .slice(0, 2)
                              .map((w) => w[0])
                              .join("")}
                          </div>
                          <Badge
                            className={schoolLevelBadge(school.level)}
                            variant="outline"
                          >
                            {school.level}
                          </Badge>
                        </div>

                        <div className="mt-4 space-y-2">
                          <div className="text-base font-bold text-charcoal">
                            {school.name}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-charcoal-light">
                            <MapPin className="h-4 w-4 text-gold" />
                            {school.location}
                          </div>
                          <div className="text-sm text-charcoal-light">
                            {school.itemCount} items
                          </div>
                        </div>

                        <div className="mt-5">
                          <a
                            href="#shop"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold/90"
                          >
                            Shop Uniforms →
                            <ShoppingBag className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
              <div className="pointer-events-auto hidden sm:flex">
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 w-10 rounded-full border-charcoal-light/60 bg-white/80 text-charcoal shadow-sm hover:bg-white"
                  onClick={onPrev}
                  disabled={!canPrev}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
              <div className="pointer-events-auto hidden sm:flex">
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 w-10 rounded-full border-charcoal-light/60 bg-white/80 text-charcoal shadow-sm hover:bg-white"
                  onClick={onNext}
                  disabled={!canNext}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

