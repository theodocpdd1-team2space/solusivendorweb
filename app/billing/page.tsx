import type { Metadata } from "next";
import { CalendarClock, CreditCard, MessageCircle, Search } from "lucide-react";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BILLING_EXAMPLE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cek Billing Domain & Hosting | SolusiVendor.com",
  description: "Cek tagihan domain, hosting, dan maintenance website vendor kamu.",
};

export default function BillingPage() {
  return (
    <>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Billing checker"
            title="Cek contoh jadwal perpanjangan domain, hosting, dan maintenance."
            description="Untuk MVP static-first, halaman ini masih dummy UI. Versi dinamis bisa dihubungkan ke data client saat dashboard sudah dibangun."
          />
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <label htmlFor="domain" className="text-sm font-black uppercase tracking-[0.16em] text-navy">
              Domain vendor
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <div className="relative grow">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="domain"
                  defaultValue={BILLING_EXAMPLE.domain}
                  className="h-12 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm font-semibold text-navy outline-none focus:border-vendorBlue"
                />
              </div>
              <button className="rounded-md bg-navy px-5 py-3 text-sm font-black text-white" type="button">
                Cek Billing
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600">Data di bawah adalah contoh tampilan, bukan data real client.</p>
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <article className="rounded-lg border border-white bg-white p-6 shadow-crisp">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-vendorBlue">Example billing data</p>
                <h1 className="mt-2 text-3xl font-black text-navy">{BILLING_EXAMPLE.domain}</h1>
              </div>
              <span className="rounded-md bg-green-50 px-3 py-2 text-sm font-black text-field">{BILLING_EXAMPLE.status}</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                ["Package", BILLING_EXAMPLE.package, CreditCard],
                ["Next due", BILLING_EXAMPLE.nextDue, CalendarClock],
                ["Amount", BILLING_EXAMPLE.amount, CreditCard],
                ["Description", BILLING_EXAMPLE.description, MessageCircle],
              ].map(([label, value, Icon]) => (
                <div key={String(label)} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <Icon className="h-6 w-6 text-vendorBlue" aria-hidden="true" />
                  <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">{String(label)}</p>
                  <p className="mt-2 font-black leading-7 text-navy">{String(value)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <WhatsAppButton message="Halo SolusiVendor, saya mau konfirmasi billing domain/hosting saya.">
                Konfirmasi via WhatsApp
              </WhatsAppButton>
            </div>
          </article>
        </div>
      </section>

      <CTASection
        title="Ada pertanyaan soal perpanjangan website vendor?"
        description="Kirim domain atau nama vendor. Tim SolusiVendor akan bantu cek status billing dan langkah berikutnya."
        message="Halo SolusiVendor, saya mau cek billing website vendor."
      />
    </>
  );
}
