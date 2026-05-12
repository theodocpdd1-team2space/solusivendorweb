"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BRAND, NAV_ITEMS } from "@/lib/constants";
import WhatsAppButton from "./WhatsAppButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/94 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="SolusiVendor home">
          <Image
            src="/solusivendor.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-md border border-slate-200 object-cover"
            priority
          />
          <div className="min-w-0">
            <p className="truncate text-base font-black text-navy">{BRAND.name}</p>
            <p className="hidden text-xs font-semibold text-slate-600 sm:block">{BRAND.line}</p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-bold text-slate-700 hover:text-vendorBlue">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <WhatsAppButton className="px-4 py-2" />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-navy lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-2 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm font-bold text-slate-700 hover:bg-skySoft hover:text-navy"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton className="mt-3 w-full" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
