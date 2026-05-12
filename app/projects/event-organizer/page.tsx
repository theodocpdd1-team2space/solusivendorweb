import type { Metadata } from "next";
import ProjectDemoPage from "@/components/ProjectDemoPage";

export const metadata: Metadata = {
  title: "Demo Website Event Organizer | SolusiVendor.com",
  description: "Demo website event organizer by SolusiVendor.",
};

export default function EventOrganizerProjectPage() {
  return <ProjectDemoPage slug="event-organizer" />;
}
