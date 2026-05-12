"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BANNERS } from "@/lib/constants";

export default function BannerSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % BANNERS.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bg-white px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative aspect-video overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-sm">
          {BANNERS.map((banner, index) => (
            <Image
              key={banner}
              src={banner}
              alt=""
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              priority={index === 0}
              className={`object-cover transition-opacity duration-700 ${
                index === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
          {BANNERS.map((banner, index) => (
            <span
              key={banner}
              className={`h-2 w-8 rounded-md transition ${index === active ? "bg-vendorBlue" : "bg-slate-300"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
