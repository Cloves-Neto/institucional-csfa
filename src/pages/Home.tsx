import { HeroBanner } from '@/features/banners';
import { BlogSection } from '@/features/blog';
import {
  SloganSection,
  SobreNosSection,
  PillarsSection,
  ModulesSection,
  DifferentialsSection,
  FacilitiesBento,
  PartnersSection,
  ContactSection,
  CtaSection,
} from '@/features/home';

export const HomePage = () => {
  return (
    <div>
      <HeroBanner />
      <SloganSection />
      <SobreNosSection />
      <PillarsSection />
      <ModulesSection />
      <DifferentialsSection />
      <FacilitiesBento />
      <PartnersSection />
      <BlogSection />
      <CtaSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;
