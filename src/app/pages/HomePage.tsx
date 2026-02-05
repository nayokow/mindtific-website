import { HeroSection } from "@/app/components/home/HeroSection";
import { GapSection } from "@/app/components/home/GapSection";
import { MethodologySection } from "@/app/components/home/MethodologySection";
import { PillarsSection } from "@/app/components/home/PillarsSection";
import { ProductEcosystem } from "@/app/components/home/ProductEcosystem";

export function HomePage() {
  return (
    <div className="bg-[#FDFBF7]">
      <HeroSection />
      <MethodologySection />
      <GapSection />
      <PillarsSection />
      <ProductEcosystem />
    </div>
  );
}