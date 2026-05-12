import type { Metadata } from "next";
import ProjectShowcase from "@/components/ProjectShowcase";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Project Demo Vendor Event | SolusiVendor.com",
  description:
    "Showcase demo website untuk sound system, multimedia, lighting, wedding, event organizer, dan dokumentasi.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Projects"
            title="Demo website untuk berbagai kategori vendor event."
            description="Semua konten di sini adalah dummy/demo untuk menjaga privasi client. Struktur halaman bisa dipakai sebagai gambaran website real vendor."
          />
        </div>
      </section>
      <ProjectShowcase />
    </>
  );
}
