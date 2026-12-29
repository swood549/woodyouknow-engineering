import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Articles",
  // Remove once this page has published content.
  robots: { index: false },
};

export default function ArticlesPage() {
  return <PlaceholderPage title="Articles" message="Articles are forthcoming." />;
}
