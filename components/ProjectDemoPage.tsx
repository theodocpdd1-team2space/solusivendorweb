import Link from "next/link";
import { ArrowLeft, Camera, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { PROJECT_DEMOS } from "@/lib/constants";
import WhatsAppButton from "./WhatsAppButton";

type ProjectSlug = keyof typeof PROJECT_DEMOS;

export default function ProjectDemoPage({ slug }: { slug: ProjectSlug }) {
  const demo = PROJECT_DEMOS[slug];

  return (
    <>
      <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-white/72 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Projects
          </Link>
          <div className="mt-10 max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">Demo by SolusiVendor</p>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">{demo.name}</h1>
            <p className="mt-4 text-xl font-bold text-white/84">{demo.category}</p>
            <p className="mt-6 text-lg leading-8 text-white/76">{demo.headline}</p>
            <div className="mt-8">
              <WhatsAppButton
                variant="light"
                message={`Halo SolusiVendor, saya mau buat website seperti demo ${demo.name}.`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-vendorBlue">Tentang vendor</p>
            <h2 className="mt-3 text-3xl font-black text-navy md:text-5xl">Website demo yang terasa seperti vendor real.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">{demo.about}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {demo.services.map((service) => (
              <article key={service} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <CheckCircle2 className="h-6 w-6 text-field" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-black text-navy">{service}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-vendorBlue">Gallery</p>
              <h2 className="mt-3 text-3xl font-black text-navy md:text-5xl">Area portfolio untuk dokumentasi event.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Foto asli client bisa menggantikan placeholder ini saat project real sudah berjalan.
              </p>
            </div>
            <span className="rounded-md bg-white px-4 py-2 text-sm font-black text-navy">Demo content</span>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {["Setup event", "Detail equipment", "Client moment"].map((item, index) => (
              <div key={item} className="aspect-[4/3] rounded-lg border border-white bg-white p-4 shadow-sm">
                <div className="flex h-full flex-col justify-between rounded-md bg-slate-100 p-5">
                  <Camera className="h-8 w-8 text-vendorBlue" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-500">Photo {index + 1}</p>
                    <p className="mt-2 text-xl font-black text-navy">{item}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <Sparkles className="h-7 w-7 text-vendorBlue" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-black text-navy">Kenapa pilih kami?</h2>
            <div className="mt-6 grid gap-3">
              {demo.why.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md bg-white p-4">
                  <CheckCircle2 className="h-5 w-5 text-field" aria-hidden="true" />
                  <span className="font-bold text-navy">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-navy p-6 text-white">
            <MessageCircle className="h-8 w-8 text-signal" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-black">Siap diskusi kebutuhan event?</h2>
            <p className="mt-4 leading-7 text-white/72">
              Tombol WhatsApp seperti ini bisa diarahkan ke nomor vendor dengan pesan sesuai kategori layanan.
            </p>
            <div className="mt-6">
              <WhatsAppButton variant="light" message={`Halo, saya tertarik dengan layanan ${demo.category}.`}>
                Chat Vendor Demo
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink px-4 py-8 text-center text-sm font-bold text-white/70 sm:px-6 lg:px-8">
        Demo by SolusiVendor
      </footer>
    </>
  );
}
