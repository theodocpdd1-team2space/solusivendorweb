import type { Metadata } from "next";
import ProjectDemoPage from "@/components/ProjectDemoPage";

export const metadata: Metadata = {
  title: "Demo Website Wedding Organizer | SolusiVendor.com",
  description: "Demo website wedding organizer by SolusiVendor.",
};

export default function WeddingProjectPage() {
  return <ProjectDemoPage slug="wedding" />;
}
