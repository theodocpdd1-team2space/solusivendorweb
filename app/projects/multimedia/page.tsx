import type { Metadata } from "next";
import ProjectDemoPage from "@/components/ProjectDemoPage";

export const metadata: Metadata = {
  title: "Demo Website Multimedia & LED | SolusiVendor.com",
  description: "Demo website vendor multimedia dan LED screen by SolusiVendor.",
};

export default function MultimediaProjectPage() {
  return <ProjectDemoPage slug="multimedia" />;
}
