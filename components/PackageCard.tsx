import { CheckCircle2 } from "lucide-react";
import type { PACKAGES } from "@/lib/constants";
import WhatsAppButton from "./WhatsAppButton";

type Package = (typeof PACKAGES)[number];

export default function PackageCard({ item }: { item: Package }) {
  return (
    <article
      className={`flex h-full flex-col rounded-lg border p-5 shadow-sm ${
        item.highlighted
          ? "border-vendorBlue bg-white shadow-crisp"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-vendorBlue">{item.label}</p>
          <h3 className="mt-2 text-2xl font-black text-navy">{item.name}</h3>
        </div>
        {item.highlighted ? (
          <span className="rounded-md bg-signal px-3 py-1 text-xs font-black text-navy">Rekomendasi</span>
        ) : null}
      </div>

      <div className="mt-5">
        {item.price ? (
          <p className="text-4xl font-black text-navy">{item.price}</p>
        ) : (
          <p className="text-2xl font-black text-navy">Detail via WhatsApp</p>
        )}
        <p className="mt-1 text-sm font-semibold text-slate-600">{item.priceNote}</p>
      </div>

      <p className="mt-4 leading-7 text-slate-700">{item.description}</p>
      <div className="mt-5 rounded-lg border border-yellow-300 bg-yellow-50 p-4">
        <p className="text-sm font-black text-navy">{item.renewal}</p>
      </div>

      <ul className="mt-5 space-y-3">
        {item.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-700">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-field" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <WhatsAppButton
          className="w-full"
          message={`Halo SolusiVendor, saya mau tanya paket ${item.name}.`}
        >
          Tanya Paket Ini
        </WhatsAppButton>
      </div>
    </article>
  );
}
