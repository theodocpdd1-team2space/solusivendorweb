import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FUTURE_TOOLS } from "@/lib/constants";
import SectionHeading from "./SectionHeading";

export default function FutureToolsSection() {
  return (
    <section id="tools" className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Tools bertahap"
          title="Website tetap produk utama, tools jadi nilai tambah vendor."
          description="Pricelist, invoice, billing, dan status checker disiapkan sebagai pendukung agar client SolusiVendor lebih mudah mengelola kebutuhan digitalnya."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {FUTURE_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group rounded-lg border border-white bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-vendorBlue hover:shadow-crisp"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-navy text-signal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-black text-navy">{tool.title}</h3>
                <p className="mt-3 min-h-28 leading-7 text-slate-700">{tool.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-vendorBlue">
                  Buka Halaman
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
