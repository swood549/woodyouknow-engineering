import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Archive",
  // Remove once this page has published content.
  robots: { index: false },
};

export default function ArchivePage() {
  return <PlaceholderPage title="Archive" message="The archive is forthcoming." />;
}
