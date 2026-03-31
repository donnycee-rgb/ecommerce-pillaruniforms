"use client";

import { Bell, Search, User } from "lucide-react";

export function MobileTopBar() {
  return (
    <div className="flex items-center justify-between border-b border-gold-light bg-white px-4 py-2 md:hidden">
      <button
        type="button"
        aria-label="Search"
        className="rounded-full p-2 text-charcoal-light hover:bg-gold-light hover:text-charcoal"
      >
        <Search className="h-5 w-5" />
      </button>

      <div className="leading-tight text-center">
        <div className="text-sm font-bold text-charcoal">Pillars</div>
        <div className="text-[11px] font-semibold text-gold">Uniform Centre</div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-full p-2 text-charcoal-light hover:bg-gold-light hover:text-charcoal"
        >
          <Bell className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Account"
          className="rounded-full p-2 text-charcoal-light hover:bg-gold-light hover:text-charcoal"
        >
          <User className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

