import Link from "next/link";
import { Mail, MessageCircle, Instagram } from "lucide-react";
import { BRAND, FUTURE_TOOLS, NAV_ITEMS, PROJECTS } from "@/lib/constants";
import { createWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-ink px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-black">{BRAND.name}</p>
          <p className="mt-2 text-sm font-bold text-signal">{BRAND.line}</p>
          <p className="mt-4 max-w-md leading-7 text-white/72">
            Jasa website murah khusus vendor event, dibuat oleh sesama vendor yang paham kebutuhan portfolio,
            pricelist, WhatsApp, dan maintenance ringan.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-field px-4 py-2 text-sm font-bold text-white hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </Link>
            <Link
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-bold text-white hover:bg-white/10"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-signal">Navigasi</h2>
          <div className="mt-4 grid gap-3">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/72 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-signal">Demo Project</h2>
          <div className="mt-4 grid gap-3">
            {PROJECTS.slice(0, 5).map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/72 hover:text-white">
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-signal">Tools</h2>
          <div className="mt-4 grid gap-3">
            {FUTURE_TOOLS.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/72 hover:text-white">
                {item.title}
              </Link>
            ))}
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-white/72">
            <Instagram className="h-4 w-4" aria-hidden="true" />
            {BRAND.instagram}
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/55">
        &copy; {new Date().getFullYear()} {BRAND.name}. Dibuat untuk vendor event Indonesia.
      </div>
    </footer>
  );
}
