import { HeroSection } from "@/components/home/HeroSection";
import { WelcomeIntroSection } from "@/components/home/WelcomeIntroSection";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { AcademicProgramsSection } from "@/components/home/AcademicProgramsSection";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { ActivitiesSection } from "@/components/home/ActivitiesSection";
import { GallerySection } from "@/components/home/GallerySection";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { AdmissionPopup } from "@/components/home/AdmissionPopup";
import { ContactPreviewSection } from "@/components/home/ContactPreviewSection";

export default function HomePage() {
  return (
    <>
      <AdmissionPopup />
      <HeroSection />
      <WelcomeIntroSection />
      <LeadershipSection />
      <WhyChooseSection />
      <AcademicProgramsSection />
      <FacilitiesSection />
      <ActivitiesSection />
      <GallerySection showFilter={false} showViewAll={true} />
      <AdmissionCTA />
      <ContactPreviewSection />
    </>
  );
}
