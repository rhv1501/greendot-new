import { HeroSlideshow } from '@/components/sections/HeroSlideshow';
import { TurnkeyExpertise } from '@/components/sections/TurnkeyExpertise';
import { AboutGreenDot } from '@/components/sections/AboutGreenDot';
import { PortfolioPreview } from '@/components/sections/PortfolioPreview';
import { InteriorsSection } from '@/components/sections/InteriorsSection';
import { PrefabSection } from '@/components/sections/PrefabSection';
import { LeadIntake } from '@/components/sections/LeadIntake';
import { FounderSection } from '@/components/sections/FounderSection';
import { FinalCtaFaq } from '@/components/sections/FinalCtaFaq';

export default function HomePage() {
  return (
    <>
      <HeroSlideshow />
      <PrefabSection />
      <InteriorsSection />
      <TurnkeyExpertise />
      <PortfolioPreview />
      <AboutGreenDot />
      <FounderSection />
      <LeadIntake />
      <FinalCtaFaq />
    </>
  );
}
