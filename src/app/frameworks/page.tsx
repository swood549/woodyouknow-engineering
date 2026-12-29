import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Frameworks",
  // Remove once this page has published content.
  robots: { index: false },
};

export default function FrameworksPage() {
  return <PlaceholderPage title="Frameworks" message="Frameworks are forthcoming." />;
}
