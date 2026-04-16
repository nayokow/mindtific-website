import { HeroSection } from "@/app/components/home/HeroSection";
import { GapSection } from "@/app/components/home/GapSection";
import { CoachingPromiseSection } from "@/app/components/home/CoachingPromiseSection";
import { PillarsSection } from "@/app/components/home/PillarsSection";
import { CouplesAuditSection } from "@/app/components/home/CouplesAuditSection";
import { SocialProofSection } from "@/app/components/home/SocialProofSection";
import { QuizCTASection } from "@/app/components/home/QuizCTASection";

export function HomePage() {
  return (
    <div className="bg-[#FDFBF7]">
      <HeroSection />
      <GapSection />
      <CoachingPromiseSection />
      <PillarsSection />
      <CouplesAuditSection />
      <SocialProofSection />
      <QuizCTASection />
    </div>
  );
}
