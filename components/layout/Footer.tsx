import Link from "next/link";
import { Globe, Mail, MessageCircle, Shield, Truck } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer id="find-a-shop" className="bg-charcoal pt-14 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-charcoal">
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
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold text-white">Pillars</div>
                <div className="text-sm font-bold text-gold">Uniform Centre</div>
              </div>
            </div>

            <p className="text-sm text-white/80">
              Premium school uniforms for Nairobi families in Rongai, Ruai and
              nearby areas.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="rounded-full bg-charcoal-light/20 p-2 text-gold hover:bg-charcoal-light/30"
                aria-label="Contact"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-charcoal-light/20 p-2 text-gold hover:bg-charcoal-light/30"
                aria-label="Website"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-charcoal-light/20 p-2 text-gold hover:bg-charcoal-light/30"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/80">
              {[
                ["Home", "#home"],
                ["Schools", "#schools"],
                ["Shop", "#shop"],
                ["Offers", "#offers"],
                ["About", "#find-a-shop"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-gold transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Support</h3>
            <ul className="space-y-2 text-sm text-white/80">
              {[
                "Delivery Info",
                "Returns",
                "Size Guide",
                "Contact Us",
                "FAQs",
              ].map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="hover:text-gold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Visit Us</h3>
            <div className="space-y-3 text-sm text-white/80">
              <div>
                <div className="font-medium text-white">Rongai Branch:</div>
                <div>Street A, near Rongai stage</div>
              </div>
              <div>
                <div className="font-medium text-white">Ruai Branch:</div>
                <div>Next to Ruai market, main road</div>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gold" />
                <span>0700 000 000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" />
                <span>hello@pillarsuniform.co.ke</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gold/20 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-white/80">
              © 2025 Pillars Uniform Centre. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="outline"
                className="border-gold/40 bg-gold/10 text-gold"
              >
                M-Pesa Accepted
              </Badge>
              <Badge
                variant="outline"
                className="border-gold/40 bg-gold/10 text-gold"
              >
                <Shield className="mr-2 h-4 w-4" />
                Secured Payments
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

