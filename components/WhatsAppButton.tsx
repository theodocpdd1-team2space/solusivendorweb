import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { createWhatsAppLink } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  children?: ReactNode;
  message?: string;
  className?: string;
  variant?: "primary" | "light" | "outline";
};

const variants = {
  primary:
    "bg-field text-white hover:bg-green-700 focus-visible:outline-green-700",
  light:
    "bg-white text-navy hover:bg-skySoft focus-visible:outline-white",
  outline:
    "border border-navy/15 bg-white text-navy hover:border-vendorBlue hover:text-vendorBlue focus-visible:outline-vendorBlue",
};

export default function WhatsAppButton({
  children = "Konsultasi Website Vendor",
  message,
  className = "",
  variant = "primary",
}: WhatsAppButtonProps) {
  return (
    <Link
      href={createWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {children}
    </Link>
  );
}
