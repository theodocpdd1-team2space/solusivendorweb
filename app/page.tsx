import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Instagram, ServerCog, ShieldCheck, UsersRound } from "lucide-react";
import AdminPanelSection from "@/components/AdminPanelSection";
import BannerSlider from "@/components/BannerSlider";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import FutureToolsSection from "@/components/FutureToolsSection";
import PackagesSection from "@/components/PackagesSection";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectShowcase from "@/components/ProjectShowcase";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PAIN_POINTS, VENDOR_CATEGORIES, WEBSITE_BENEFITS } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <BannerSlider />

      <section className="relative isolate overflow-hidden bg-navy px-4 py-20 text-white sm:px-6 lg:px-8">
        <Image
          src="/banner2.png"
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 -z-10 bg-navy/82" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">
              Solusi Digitalisasi Vendor by VJMRTIM
            </p>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              Website murah khusus vendor event, dibuat oleh sesama vendor.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/78">
              Kami sesama vendor, kami paham kebutuhan lapangan: portfolio, pricelist, WhatsApp,
              client trust, domain, hosting, dan maintenance yang tidak bikin pusing.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton variant="light" />
              <Link
                href="#paket"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Lihat Paket
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              ["Static-first", "MVP ringan tanpa database"],
              ["WhatsApp leads", "CTA langsung ke chat calon client"],
              ["VPS ready", "Siap GitHub pull, build, dan run"],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-lg border border-white/15 bg-white/8 p-5 backdrop-blur">
                <p className="text-xl font-black">{title}</p>
                <p className="mt-2 text-sm leading-6 text-white/70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="Masalah vendor"
            title="Instagram bagus untuk ramai, tapi belum tentu cukup untuk dipercaya."
            description="Feed bergerak cepat, link sering tercecer, dan calon client harus tanya hal yang sama berkali-kali. Website membuat informasi penting vendor punya rumah yang jelas."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {PAIN_POINTS.map((point) => (
              <article key={point} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <Instagram className="h-6 w-6 text-vendorBlue" aria-hidden="true" />
                <p className="mt-4 leading-7 text-slate-700">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Benefit website"
            title="Website membuat vendor lebih mudah dijelaskan, ditemukan, dan dihubungi."
            description="Bukan untuk menggantikan Instagram, tapi untuk melengkapi cara vendor tampil profesional di mata client."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {WEBSITE_BENEFITS.map((benefit) => (
              <article key={benefit} className="rounded-lg bg-white p-5 shadow-sm">
                <CheckCircle2 className="h-6 w-6 text-field" aria-hidden="true" />
                <p className="mt-4 leading-7 text-slate-700">{benefit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-6">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-vendorBlue">Website</p>
            <h2 className="mt-3 text-3xl font-black text-navy">Rumah digital yang terstruktur.</h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              {["Profil vendor jelas", "Portfolio mudah discan", "Pricelist punya konteks", "CTA WhatsApp fokus"].map(
                (item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-field" aria-hidden="true" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-vendorBlue">Instagram</p>
            <h2 className="mt-3 text-3xl font-black text-navy">Feed sosial yang cepat lewat.</h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              {["Konten mudah tertimbun", "Informasi harga tercecer", "Portfolio campur dengan update harian", "Client tetap banyak bertanya"].map(
                (item) => (
                  <li key={item} className="flex gap-3">
                    <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-vendorBlue" aria-hidden="true" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading
              light
              eyebrow="Kami juga vendor"
              title="SolusiVendor dibuat dari kebutuhan lapangan, bukan teori agensi."
              description="Kami tahu rasanya ditanya paket jam 11 malam, diminta portfolio cepat, dan harus menjelaskan domain-hosting ke client yang belum familiar."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {VENDOR_CATEGORIES.slice(0, 6).map((category) => (
                <span key={category} className="rounded-md border border-white/15 px-3 py-2 text-sm font-semibold text-white/78">
                  {category}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { title: "Portfolio", desc: "Bukan cuma foto, tapi bukti kerja.", icon: UsersRound },
              { title: "Trust", desc: "Client lebih tenang saat info vendor jelas.", icon: ShieldCheck },
              { title: "Care", desc: "Server dan maintenance dijaga sederhana.", icon: ServerCog },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-white/15 bg-white/8 p-5">
                  <Icon className="h-7 w-7 text-signal" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-2 leading-7 text-white/70">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <SectionHeading
            eyebrow="Kenapa bisa murah?"
            title="Biaya ditekan karena website vendor dibuat ringan dan server dikelola sendiri."
            description="MVP tidak memaksa database, dashboard, atau fitur berat. Fokusnya website cepat, portfolio jelas, dan WhatsApp lead. Karena itu renewal bisa dibuat masuk akal."
          />
          <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-6 shadow-sm">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-navy">Recurring highlight</p>
            <p className="mt-3 text-4xl font-black text-navy">Mulai 700 perak per hari</p>
            <p className="mt-3 leading-7 text-slate-700">
              Untuk menjaga domain, hosting/server, basic maintenance, uptime care, dan ruang berkembang ke add-on
              seperti Pricelist Plus atau admin panel.
            </p>
          </div>
        </div>
      </section>

      <AdminPanelSection />
      <ProjectShowcase limit={5} />
      <PackagesSection />
      <FutureToolsSection />
      <ProcessSteps />

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="QnA"
            title="Pertanyaan yang sering muncul sebelum vendor punya website."
            description="Jawaban singkat untuk membantu vendor memahami domain, Google, admin panel, bahan website, dan biaya tahunan."
          />
          <div className="mt-10">
            <FAQ />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
