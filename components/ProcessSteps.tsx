import { MessageSquareText, Rocket, Send, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    title: "Konsultasi",
    description: "Ceritakan jenis vendor, area layanan, dan target client.",
    icon: MessageSquareText,
  },
  {
    title: "Kirim Materials",
    description: "Kirim profil, layanan, foto portfolio, kontak, dan pricelist.",
    icon: Send,
  },
  {
    title: "Website Creation",
    description: "Kami susun copy, layout, CTA WhatsApp, dan halaman responsive.",
    icon: Wrench,
  },
  {
    title: "Review & Launch",
    description: "Final check dari vendor, lalu website siap online.",
    icon: Rocket,
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proses kerja"
          title="Dari bahan mentah sampai website live dalam alur yang jelas."
          description="Kami bantu sederhanakan prosesnya supaya vendor bisa tetap fokus kerja lapangan."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-navy text-signal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-3xl font-black text-slate-200">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-black text-navy">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
