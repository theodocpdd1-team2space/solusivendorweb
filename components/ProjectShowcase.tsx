import { PROJECTS } from "@/lib/constants";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function ProjectShowcase({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our latest project"
          title="Contoh website demo untuk berbagai vendor event."
          description="Data project di bawah adalah dummy/demo untuk menjaga privasi client. Bentuk final bisa disesuaikan dengan foto, layanan, dan gaya brand vendor."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
