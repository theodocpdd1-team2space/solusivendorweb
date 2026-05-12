import WhatsAppButton from "./WhatsAppButton";

type CTASectionProps = {
  title?: string;
  description?: string;
  message?: string;
};

export default function CTASection({
  title = "Mau website vendor yang rapi tanpa ribet?",
  description = "Kirim jenis vendor, area layanan, dan bahan yang sudah ada. Kita bantu pilih paket paling masuk akal untuk kebutuhan sekarang.",
  message = "Halo SolusiVendor, saya mau konsultasi website vendor.",
}: CTASectionProps) {
  return (
    <section className="bg-navy px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">Konsultasi gratis</p>
          <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-white/76 md:text-lg">{description}</p>
        </div>
        <WhatsAppButton variant="light" message={message} className="shrink-0" />
      </div>
    </section>
  );
}
