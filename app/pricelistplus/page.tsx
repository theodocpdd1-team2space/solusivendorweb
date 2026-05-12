import type { Metadata } from "next";
import Image from "next/image";
import { Calculator, CheckCircle2, Filter, MessageCircle, Smartphone, Tags } from "lucide-react";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Pricelist Online Vendor | SolusiVendor.com",
  description:
    "Buat pricelist vendor jadi halaman online interaktif yang bisa dibuka 24 jam dan langsung terhubung ke WhatsApp.",
};

const features = [
  { title: "Kategori Paket", description: "Pisahkan paket wedding, corporate, gereja, indoor, outdoor, dan add-on.", icon: Tags },
  { title: "Filter Cepat", description: "Client bisa melihat opsi sesuai kebutuhan tanpa membaca PDF panjang.", icon: Filter },
  { title: "Estimasi Ringan", description: "Tampilkan contoh subtotal agar calon client lebih siap konsultasi.", icon: Calculator },
  { title: "CTA WhatsApp", description: "Setiap paket diarahkan ke chat dengan pesan yang sudah rapi.", icon: MessageCircle },
];

const packages = [
  ["Sound basic indoor", "2 speaker aktif, mixer, 2 mic wireless", "Tanya harga"],
  ["LED screen 3x2", "Panel LED, processor, operator multimedia", "Tanya harga"],
  ["Wedding documentation", "Foto, video highlight, online gallery", "Tanya harga"],
];

export default function PricelistPlusPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy px-4 py-20 text-white sm:px-6 lg:px-8">
        <Image src="/banner3.png" alt="" fill sizes="100vw" className="absolute inset-0 -z-20 object-cover opacity-30" priority />
        <div className="absolute inset-0 -z-10 bg-navy/84" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">Pricelist Plus</p>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              Pricelist kamu jangan cuma PDF. Bikin jadi halaman interaktif yang bisa dibuka 24 jam.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/78">
              Calon client bisa melihat paket, add-on, detail layanan, dan langsung tanya lewat WhatsApp tanpa
              vendor harus kirim file berulang-ulang.
            </p>
            <div className="mt-8">
              <WhatsAppButton variant="light" message="Halo SolusiVendor, saya tertarik dengan Pricelist Plus." />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Masalah PDF"
            title="PDF mudah dikirim, tapi sering jadi percakapan ulang dari awal."
            description="File bisa tenggelam di chat, tidak ramah mobile, dan sulit diarahkan ke paket tertentu saat calon client sedang membandingkan opsi."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {["Client harus download file", "Harga dan add-on sulit discan", "Update versi baru bikin bingung", "Tidak ada tombol tanya paket yang spesifik"].map(
              (item) => (
                <article key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <Smartphone className="h-6 w-6 text-vendorBlue" aria-hidden="true" />
                  <p className="mt-4 font-semibold leading-7 text-slate-700">{item}</p>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="bg-skySoft px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Fitur"
            title="Pricelist online yang lebih enak dibaca calon client."
            description="Cocok sebagai add-on untuk vendor yang sering menerima pertanyaan harga, paket, dan detail layanan lewat WhatsApp."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Demo layout"
            title="Tampilan contoh untuk paket, add-on, dan CTA."
            description="Isi di bawah dummy, tetapi struktur ini bisa dipakai untuk sound system, multimedia, lighting, WO, EO, dan dokumentasi."
          />
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap gap-2">
              {["Wedding", "Corporate", "Indoor", "Outdoor", "Add-on"].map((tag) => (
                <span key={tag} className="rounded-md bg-white px-3 py-2 text-sm font-bold text-navy">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-5 grid gap-4">
              {packages.map(([name, detail, price]) => (
                <article key={name} className="rounded-lg bg-white p-5 shadow-sm">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h2 className="text-xl font-black text-navy">{name}</h2>
                      <p className="mt-2 leading-7 text-slate-700">{detail}</p>
                    </div>
                    <span className="rounded-md bg-yellow-50 px-3 py-2 text-sm font-black text-navy">{price}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Use cases"
            title="Dipakai saat client sering tanya detail paket."
            description="Pricelist Plus membantu vendor menjelaskan range layanan tanpa harus mengulang pesan yang sama setiap hari."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {["Paket rental sound", "Paket LED dan multimedia", "Paket dokumentasi foto-video", "Paket wedding organizer", "Paket lighting panggung", "Add-on transport dan crew"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
                  <CheckCircle2 className="h-5 w-5 text-field" aria-hidden="true" />
                  <span className="font-bold text-navy">{item}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <CTASection
        title="Mau pricelist vendor kamu jadi halaman yang lebih gampang dibuka?"
        description="Kirim PDF atau daftar paket lama. Kita bantu ubah menjadi layout online yang lebih jelas dan siap WhatsApp."
        message="Halo SolusiVendor, saya mau konsultasi Pricelist Plus."
      />
    </>
  );
}
