import { DemoBanner } from "@/components/demos/DemoBanner";
import { NewsPortalDemo } from "@/components/demos/NewsPortalDemo";
export const metadata = {
    title: "Local News Portal Concept Demo",
    description: "Interactive concept demo of a local news portal with sponsor slots, pausable bulletin ticker, and AdSense-ready zones.",
    robots: {
        index: false,
        follow: false,
    },
};
export default function NewsPortalDemoPage() {
    return (<>
      <DemoBanner />
      <NewsPortalDemo />
    </>);
}
