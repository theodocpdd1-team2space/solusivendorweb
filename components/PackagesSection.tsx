import { PACKAGES } from "@/lib/constants";
import PackageCard from "./PackageCard";
import SectionHeading from "./SectionHeading";

export default function PackagesSection() {
  return (
    <section id="paket" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Paket website"
            title="Mulai dari Rp99rb, lalu biaya tahunannya tetap ringan."
            description="Harga publik hanya ditampilkan untuk Super Hemat. Paket lain disesuaikan dengan domain, konten, fitur, dan kebutuhan update vendor."
          />
          <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-4 md:max-w-sm">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-navy">Highlight renewal</p>
            <p className="mt-2 text-2xl font-black text-navy">+/- 700 perak / hari</p>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Untuk menjaga domain, hosting, server, dan care website tetap aktif di tahun berikutnya.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((item) => (
            <PackageCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
