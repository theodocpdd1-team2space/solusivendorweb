import { ADMIN_FEATURES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";

export default function AdminPanelSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="Admin panel optional"
          title="Mau update foto dan pricelist sendiri? Bisa pakai admin panel."
          description="Untuk MVP ini admin panel adalah fitur marketing dan opsi premium/future. Website tetap static-first, ringan, dan tidak butuh database untuk versi awal."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {ADMIN_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-vendorBlue text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-black text-navy">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-700">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
