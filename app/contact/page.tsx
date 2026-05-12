import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BRAND } from "@/lib/constants";
import { createWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak SolusiVendor.com",
  description: "Hubungi SolusiVendor untuk konsultasi website vendor event melalui WhatsApp, Instagram, atau email.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Kontak"
            title="Konsultasi website vendor event lewat WhatsApp."
            description="Ceritakan jenis vendor, area layanan, bahan yang sudah ada, dan target client. Kami bantu arahkan paket yang paling cocok."
          />
          <div className="grid gap-4">
            {[
              {
                title: "WhatsApp",
                value: "Konsultasi website vendor",
                href: createWhatsAppLink(),
                icon: MessageCircle,
              },
              {
                title: "Instagram",
                value: BRAND.instagram,
                href: "https://instagram.com/solusivendor",
                icon: Instagram,
              },
              {
                title: "Email",
                value: BRAND.email,
                href: `mailto:${BRAND.email}`,
                icon: Mail,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-5 transition hover:border-vendorBlue hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-vendorBlue text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-500">{item.title}</p>
                      <p className="mt-1 font-black text-navy">{item.value}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-vendorBlue">Short form</p>
            <h2 className="mt-3 text-3xl font-black text-navy md:text-5xl">Siapkan info ini sebelum chat.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Semakin jelas bahan awalnya, semakin cepat website bisa dirancang dan dipaketkan.
            </p>
          </div>
          <div className="rounded-lg border border-white bg-white p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              {["Nama vendor", "Jenis layanan", "Area layanan", "Link Instagram", "Foto portfolio", "Pricelist lama"].map(
                (item) => (
                  <div key={item}>
                    <label className="text-sm font-bold text-slate-600">{item}</label>
                    <div className="mt-2 h-12 rounded-md border border-slate-200 bg-slate-50" />
                  </div>
                ),
              )}
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message="Halo SolusiVendor, saya mau konsultasi. Saya sudah siapkan data vendor.">
                Kirim via WhatsApp
              </WhatsAppButton>
              <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600">
                <Send className="h-4 w-4" aria-hidden="true" />
                Form display only
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg border border-slate-200 bg-slate-50 p-6">
          <div className="flex gap-3">
            <MapPin className="mt-1 h-6 w-6 shrink-0 text-vendorBlue" aria-hidden="true" />
            <div>
              <h2 className="text-2xl font-black text-navy">{BRAND.line}</h2>
              <p className="mt-3 leading-7 text-slate-700">
                Fokus membantu vendor event Indonesia membangun website yang affordable, professional, dan mudah
                diarahkan ke WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Langsung chat saja, bahan belum harus sempurna."
        description="Mulai dari ngobrol dulu. Kami bantu susun kebutuhan website dari kondisi vendor kamu sekarang."
        message="Halo SolusiVendor, saya mau mulai konsultasi website vendor."
      />
    </>
  );
}
