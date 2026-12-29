import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "About",
  // Remove once this page has published content.
  robots: { index: false },
};

export default function AboutPage() {
  return <PlaceholderPage title="About" message="More about this publication is forthcoming." />;
}
