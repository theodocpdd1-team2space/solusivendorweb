import { HelpCircle } from "lucide-react";
import { FAQS } from "@/lib/constants";

export default function FAQ({ items = FAQS }: { items?: typeof FAQS }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article key={item.question} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex gap-3">
            <HelpCircle className="mt-1 h-5 w-5 shrink-0 text-vendorBlue" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-black text-navy">{item.question}</h3>
              <p className="mt-2 leading-7 text-slate-700">{item.answer}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
