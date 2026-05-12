import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, MessageCircle, MonitorSmartphone, Search, ServerCog } from "lucide-react";
import AdminPanelSection from "@/components/AdminPanelSection";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import PackagesSection from "@/components/PackagesSection";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectShowcase from "@/components/ProjectShowcase";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PAIN_POINTS, WEBSITE_FEATURES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Jasa Website Vendor Event | SolusiVendor.com",
  description:
    "Jasa pembuatan website untuk vendor sound system, multimedia, lighting, EO, wedding, dokumentasi, dan vendor event lainnya.",
};

export default function WebsitePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy px-4 py-20 text-white sm:px-6 lg:px-8">
        <Image src="/banner1.png" alt="" fill sizes="100vw" className="absolute inset-0 -z-20 object-cover opacity-28" priority />
        <div className="absolute inset-0 -z-10 bg-navy/84" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">Jasa website vendor event</p>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              Bikin vendor lebih dipercaya dengan website yang jelas, ringan, dan siap WhatsApp.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/78">
              Untuk sound system, multimedia, lighting, EO, wedding, dokumentasi, live streaming, dekorasi,
              dan vendor event lain yang ingin tampil rapi tanpa biaya agensi besar.
            </p>
            <div className="mt-8">
              <WhatsAppButton variant="light" message="Halo SolusiVendor, saya mau buat website vendor event." />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Pain points"
            title="Vendor sering sudah punya portfolio, tapi belum punya tempat yang rapi untuk menjualnya."
            description="Website membantu calon client melihat profil, layanan, bukti kerja, dan kontak tanpa harus scroll terlalu jauh."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {PAIN_POINTS.map((point) => (
              <article key={point} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <MessageCircle className="h-6 w-6 text-vendorBlue" aria-hidden="true" />
                <p className="mt-4 leading-7 text-slate-700">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Fitur website"
            title="Semua yang vendor butuhkan untuk mulai terlihat profesional."
            description="Fokus pada informasi yang benar-benar dicari calon client: vendor ini siapa, bisa apa, pernah handle apa, harganya bagaimana, dan kontaknya ke mana."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {WEBSITE_FEATURES.map((feature) => {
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
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            {
              icon: MonitorSmartphone,
              title: "Mobile-first",
              desc: "Mayoritas calon client membuka dari HP, jadi layout dibuat nyaman dibaca dari layar kecil.",
            },
            {
              icon: Search,
              title: "SEO basic",
              desc: "Judul, struktur, dan copy disiapkan agar brand vendor lebih mudah dikenali mesin pencari.",
            },
            {
              icon: ServerCog,
              title: "VPS ready",
              desc: "Project siap dipush ke GitHub, ditarik di VPS, build, dan dijalankan dengan PM2, Docker, atau Coolify.",
            },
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

      <AdminPanelSection />
      <PackagesSection />
      <ProjectShowcase limit={3} />
      <ProcessSteps />

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="QnA website"
            title="Pertanyaan umum sebelum mulai bikin website vendor."
            description="Mulai dari domain, bahan yang harus dikirim, sampai opsi update sendiri lewat admin panel."
          />
          <div className="mt-10">
            <FAQ />
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg border border-slate-200 bg-slate-50 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {["Profil vendor", "Daftar layanan", "Foto portfolio", "Kontak WhatsApp", "Instagram", "Area layanan"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3 rounded-md bg-white p-4">
                  <CheckCircle2 className="h-5 w-5 text-field" aria-hidden="true" />
                  <span className="font-bold text-navy">{item}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <CTASection
        title="Siap bikin website vendor dari bahan yang sudah kamu punya?"
        description="Kirim bahan seadanya dulu. Kita bantu rapikan struktur, copy, CTA, dan paket yang paling cocok."
        message="Halo SolusiVendor, saya siap konsultasi pembuatan website vendor."
      />
    </>
  );
}
