import { DemoBanner } from "@/components/demos/DemoBanner";
import { ClinicLandingDemo } from "@/components/demos/ClinicLandingDemo";
export const metadata = {
    title: "Clinic & Service Landing Page Concept Demo",
    description: "Mobile-first concept demo built for paid search traffic with clear clinic hours, services, and sticky enquiry bar.",
    robots: {
        index: false,
        follow: false,
    },
};
export default function ClinicLandingDemoPage() {
    return (<>
      <DemoBanner />
      <ClinicLandingDemo />
    </>);
}
