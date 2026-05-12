import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PROJECTS } from "@/lib/constants";

type Project = (typeof PROJECTS)[number];

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={project.href}
      className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-vendorBlue hover:shadow-crisp"
    >
      <div className={`h-2 w-24 rounded-md ${project.accent}`} />
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-vendorBlue">{project.category}</p>
      <h3 className="mt-2 text-2xl font-black text-navy">{project.title}</h3>
      <p className="mt-3 grow leading-7 text-slate-700">{project.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-navy">
        Lihat Demo
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
