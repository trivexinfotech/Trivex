import { NewsDemo } from "@/components/NewsDemo";

export const metadata = {
  title: "Local News Portal Concept Demo",
  description: "Concept demo of a local news portal with sponsor slots and a show-ad-zones toggle.",
  robots: { index: false, follow: false },
};

export default function NewsPortalDemoPage() {
  return <NewsDemo />;
}
