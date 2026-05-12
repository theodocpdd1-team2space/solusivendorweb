import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "SolusiVendor.com | Solusi Digitalisasi Vendor by VJMRTIM",
  description:
    "Jasa website murah khusus vendor event. Bantu vendor tampil profesional, punya portfolio online, pricelist digital, dan mudah dihubungi calon client.",
  metadataBase: new URL("https://solusivendor.com"),
  openGraph: {
    title: "SolusiVendor.com | Solusi Digitalisasi Vendor by VJMRTIM",
    description:
      "Jasa website murah khusus vendor event untuk sound system, multimedia, lighting, EO, wedding, dokumentasi, dan vendor event lainnya.",
    url: "https://solusivendor.com",
    siteName: BRAND.name,
    images: [{ url: "/banner1.png", width: 1600, height: 900, alt: BRAND.name }],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
