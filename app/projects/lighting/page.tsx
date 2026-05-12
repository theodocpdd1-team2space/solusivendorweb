import type { Metadata } from "next";
import ProjectDemoPage from "@/components/ProjectDemoPage";

export const metadata: Metadata = {
  title: "Demo Website Lighting | SolusiVendor.com",
  description: "Demo website vendor lighting by SolusiVendor.",
};

export default function LightingProjectPage() {
  return <ProjectDemoPage slug="lighting" />;
}
