import type { Metadata } from "next";
import Image from "next/image";
import { Badge, Building2, Download, FileClock, Palette, Percent, ReceiptText, UserRound } from "lucide-react";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Invoice Maker Vendor | SolusiVendor.com",
  description:
    "Coming soon tools invoice profesional untuk vendor event dengan export PDF, tema invoice, dan logo bisnis.",
};

const features = [
  { title: "Logo Bisnis", description: "Invoice tampil dengan identitas vendor yang rapi.", icon: Badge },
  { title: "Data Client", description: "Nama, perusahaan, kontak, dan alamat acara bisa tersusun jelas.", icon: UserRound },
  { title: "Item Invoice", description: "Masukkan layanan, qty, harga, diskon, dan catatan.", icon: ReceiptText },
  { title: "Diskon & Pajak", description: "Siapkan opsi diskon dan tax untuk kebutuhan corporate.", icon: Percent },
  { title: "Tema Invoice", description: "Pilih tampilan bersih sesuai karakter brand vendor.", icon: Palette },
  { title: "Export PDF", description: "Rencana fitur export invoice profesional pada versi berikutnya.", icon: Download },
];

export default function InvoiceMakerPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy px-4 py-20 text-white sm:px-6 lg:px-8">
        <Image src="/banner4.png" alt="" fill sizes="100vw" className="absolute inset-0 -z-20 object-cover opacity-30" priority />
        <div className="absolute inset-0 -z-10 bg-navy/84" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">Coming soon</p>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              Invoice Maker untuk vendor event yang ingin terlihat lebih profesional.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/78">
              Rencana tools untuk membuat invoice dengan logo bisnis, data client, item pekerjaan, diskon,
              tema, dan export PDF. Untuk MVP, halaman ini menjadi landing page future product.
            </p>
            <div className="mt-8">
              <WhatsAppButton variant="light" message="Halo SolusiVendor, saya mau tanya rencana Invoice Maker." />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Future tool"
            title="Invoice bersih membantu vendor terlihat siap di depan client."
            description="Banyak vendor masih membuat invoice manual dari chat, template lama, atau file yang sulit konsisten. Invoice Maker disiapkan sebagai add-on setelah website utama berjalan."
          />
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="rounded-lg bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-vendorBlue">Invoice draft</p>
                  <h2 className="mt-2 text-2xl font-black text-navy">SV-INV-0001</h2>
                </div>
                <span className="rounded-md bg-yellow-50 px-3 py-2 text-sm font-black text-navy">Preview</span>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-slate-500">Bill to</p>
                  <p className="mt-1 font-black text-navy">PT Client Event</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500">Vendor</p>
                  <p className="mt-1 font-black text-navy">Vendor Sound System</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {[
                  ["Sound system indoor", "Rp2.500.000"],
                  ["Wireless mic add-on", "Rp350.000"],
                  ["Transport crew", "Rp250.000"],
                ].map(([item, price]) => (
                  <div key={item} className="flex justify-between gap-4 rounded-md bg-slate-50 p-3 text-sm">
                    <span className="font-semibold text-slate-700">{item}</span>
                    <span className="font-black text-navy">{price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-between gap-4 border-t border-slate-200 pt-5">
                <span className="text-lg font-black text-navy">Total</span>
                <span className="text-lg font-black text-navy">Rp3.100.000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Rencana fitur"
            title="Dibuat bertahap untuk kebutuhan invoice vendor."
            description="History invoice dan payment gateway masuk roadmap berikutnya, bukan bagian wajib MVP static-first."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="rounded-lg bg-white p-5 shadow-sm">
                  <Icon className="h-7 w-7 text-vendorBlue" aria-hidden="true" />
                  <h2 className="mt-5 text-xl font-black text-navy">{feature.title}</h2>
                  <p className="mt-3 leading-7 text-slate-700">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            { title: "History Invoice", desc: "Roadmap untuk menyimpan dan membuka invoice lama.", icon: FileClock },
            { title: "Client Corporate", desc: "Format lebih siap untuk kebutuhan procurement dan administrasi.", icon: Building2 },
            { title: "Payment Gateway", desc: "Opsional di masa depan untuk pembayaran dan tracking status.", icon: ReceiptText },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <Icon className="h-7 w-7 text-vendorBlue" aria-hidden="true" />
                <h2 className="mt-5 text-2xl font-black text-navy">{item.title}</h2>
                <p className="mt-3 leading-7 text-slate-700">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection
        title="Butuh website dulu sambil menunggu Invoice Maker?"
        description="MVP SolusiVendor fokus membuat website vendor live dulu. Invoice Maker disiapkan sebagai tools tambahan berikutnya."
        message="Halo SolusiVendor, saya mau konsultasi website dan Invoice Maker."
      />
    </>
  );
}
