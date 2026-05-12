import type { Metadata } from "next";
import { AlertCircle, Clock, Search } from "lucide-react";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CHECK_ITEMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cek Status Website Vendor | SolusiVendor.com",
  description: "Cek status website, domain, dan SSL vendor kamu.",
};

export default function StatusPage() {
  return (
    <>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Status checker"
            title="Cek contoh status website, domain, SSL, dan response."
            description="Ini static/dummy first UI untuk MVP. Nanti status checker bisa dibuat dinamis memakai endpoint monitoring atau database client."
          />
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <label htmlFor="status-domain" className="text-sm font-black uppercase tracking-[0.16em] text-navy">
              Domain website
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <div className="relative grow">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="status-domain"
                  defaultValue="vendorcontoh.com"
                  className="h-12 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm font-semibold text-navy outline-none focus:border-vendorBlue"
                />
              </div>
              <button className="rounded-md bg-navy px-5 py-3 text-sm font-black text-white" type="button">
                Cek Status
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600">Status di bawah adalah contoh tampilan untuk halaman publik.</p>
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <article className="rounded-lg border border-white bg-white p-6 shadow-crisp">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-vendorBlue">Example status</p>
                <h1 className="mt-2 text-3xl font-black text-navy">vendorcontoh.com</h1>
              </div>
              <span className="rounded-md bg-green-50 px-3 py-2 text-sm font-black text-field">Online</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {CHECK_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-green-50 text-field">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-black text-navy">{item.label}</p>
                      <p className="text-sm text-slate-600">Normal</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-lg bg-slate-50 p-5 md:flex-row md:items-center">
              <div className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-vendorBlue" aria-hidden="true" />
                <div>
                  <p className="font-black text-navy">Last checked</p>
                  <p className="text-sm text-slate-600">12 Mei 2026, 19:00 WIB</p>
                </div>
              </div>
              <WhatsAppButton message="Halo SolusiVendor, saya mau lapor issue status website saya.">
                Laporkan Issue
              </WhatsAppButton>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-lg border border-slate-200 bg-slate-50 p-6">
          <div className="flex gap-3">
            <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-vendorBlue" aria-hidden="true" />
            <div>
              <h2 className="text-2xl font-black text-navy">Jika status tidak normal</h2>
              <p className="mt-3 leading-7 text-slate-700">
                Screenshot halaman ini dan kirim ke WhatsApp SolusiVendor agar bisa dicek domain, SSL, server,
                atau konfigurasi DNS-nya.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Website terasa error atau tidak bisa dibuka?"
        description="Kirim domain dan screenshot. Kami bantu cek kemungkinan masalah DNS, SSL, server, atau cache."
        message="Halo SolusiVendor, saya mau cek status website saya."
      />
    </>
  );
}
