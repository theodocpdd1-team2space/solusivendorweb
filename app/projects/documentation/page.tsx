import type { Metadata } from "next";
import ProjectDemoPage from "@/components/ProjectDemoPage";

export const metadata: Metadata = {
  title: "Demo Website Documentation Vendor | SolusiVendor.com",
  description: "Demo website vendor dokumentasi foto dan video by SolusiVendor.",
};

export default function DocumentationProjectPage() {
  return <ProjectDemoPage slug="documentation" />;
}
