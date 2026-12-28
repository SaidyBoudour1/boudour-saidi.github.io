import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/ui/Marquee";
import { ExpertiseOverview } from "@/components/home/ExpertiseOverview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ShortBio } from "@/components/home/ShortBio";
import { ContactCta } from "@/components/home/ContactCta";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
  description: `${SITE_CONFIG.heroTagline} ${SITE_CONFIG.heroIntro}`,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Marquee />
      <ExpertiseOverview />
      <FeaturedProjects />
      <ShortBio />
      <ContactCta />
    </>
  );
}
