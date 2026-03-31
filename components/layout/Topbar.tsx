"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export function Topbar() {
  const [open, setOpen] = React.useState(true);

  const marquee =
    "Free school delivery on orders above Ksh 2,000 · Term 2 uniforms now available · Shops in Rongai & Ruai · M-Pesa accepted";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-charcoal text-gold overflow-hidden"
        >
          <div className="relative">
            <div className="flex items-center overflow-hidden px-4 py-2">
              <div className="flex w-max gap-10 pillars-marquee">
                <span className="whitespace-nowrap text-sm font-medium">
                  {marquee}
                </span>
                <span className="whitespace-nowrap text-sm font-medium">
                  {marquee}
                </span>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gold/90 hover:bg-charcoal-light/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Close announcement bar"
              whileTap={{ scale: 0.95 }}
            >
              <X className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

