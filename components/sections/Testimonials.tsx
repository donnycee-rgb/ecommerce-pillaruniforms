"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Quote, Star } from "lucide-react";

import { testimonials, type Testimonial } from "@/lib/dummy-data";

const starRow = Array.from({ length: 5 });

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const reducedMotion = reduceMotion ?? false;

  // TODO: replace with Supabase fetch
  const data = testimonials;

  const plugins = React.useMemo(
    () =>
      reducedMotion
        ? []
        : [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })],
    [reducedMotion],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    plugins,
  );

  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setSelected(emblaApi.selectedScrollSnap());
    };
    update();
    emblaApi.on("select", update);
    return () => {
      emblaApi.off("select", update);
    };
  }, [emblaApi]);

  return (
    <section className="bg-gold-light py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-center text-2xl font-extrabold text-charcoal"
          initial={reducedMotion ? false : { y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.35 }}
        >
          What Nairobi Parents Say
        </motion.h2>

        <div className="mt-8">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4 pb-2">
              {data.map((t, idx) => (
                <TestimonialCard
                  key={`${t.name}-${idx}`}
                  testimonial={t}
                  active={idx === selected}
                  reduceMotion={reducedMotion}
                  slideClassName="w-[92%] sm:w-[70%] lg:w-[34%]"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          {data.map((_, idx) => {
            const isActive = idx === selected;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => emblaApi?.scrollTo(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  isActive ? "bg-gold" : "bg-charcoal-light/40"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  active,
  reduceMotion,
  slideClassName,
}: {
  testimonial: Testimonial;
  active: boolean;
  reduceMotion: boolean;
  slideClassName: string;
}) {
  return (
    <motion.div
      className={slideClassName}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={
        active
          ? reduceMotion
            ? { opacity: 1, y: 0, scale: 1.02 }
            : { opacity: 1, y: 0, scale: 1.02 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{ duration: 0.25 }}
    >
      <div
        className={`h-full rounded-3xl border bg-off-white p-6 ${
          active ? "border-gold" : "border-charcoal-light/40"
        }`}
      >
        <div className="flex items-start justify-between">
          <div className="text-gold">
            <Quote className="h-8 w-8" />
          </div>
          <div className="flex items-center gap-1">
            {starRow.map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm italic text-charcoal-light">
          &quot;{testimonial.quote}&quot;
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-bold text-charcoal">
              {testimonial.name}
            </div>
            <div className="text-sm text-charcoal-light">{testimonial.school}</div>
          </div>
          <div className="rounded-full bg-charcoal px-3 py-2 text-xs font-semibold text-gold">
            {testimonial.location}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

