import { usePageMeta } from "../lib/hooks";
import { Hero } from "../components/home/Hero";
import { PartMarquee } from "../components/home/PartMarquee";
import { RulesBand } from "../components/home/RulesBand";
import { WhyBand } from "../components/home/WhyBand";
import { CatalogBand } from "../components/home/CatalogBand";
import { StacksBand } from "../components/home/StacksBand";
import { SpecimenBand } from "../components/home/SpecimenBand";

export function Home() {
  usePageMeta(undefined, undefined);

  return (
    <main id="main" className="home">
      <Hero />
      <PartMarquee />
      <RulesBand />
      <WhyBand />
      <CatalogBand />
      <StacksBand />
      <SpecimenBand />
    </main>
  );
}
