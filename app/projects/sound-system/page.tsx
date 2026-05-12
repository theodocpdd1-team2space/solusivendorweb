import type { Metadata } from "next";
import ProjectDemoPage from "@/components/ProjectDemoPage";

export const metadata: Metadata = {
  title: "Demo Website Sound System | SolusiVendor.com",
  description: "Demo website vendor rental sound system by SolusiVendor.",
};

export default function SoundSystemProjectPage() {
  return <ProjectDemoPage slug="sound-system" />;
}
