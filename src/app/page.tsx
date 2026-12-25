import { AuthorityBar } from "@/components/AuthorityBar";
import { CollectionsSection } from "@/components/CollectionsSection";
import { Footer } from "@/components/Footer";
import { HeritageSection } from "@/components/HeritageSection";
import { HeroSection } from "@/components/HeroSection";
import { InstagramShowcaseSection } from "@/components/InstagramShowcaseSection";
import { Navbar } from "@/components/Navbar";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProcessSection } from "@/components/ProcessSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />
      <main id="top" className="flex-1">
        <HeroSection />
        <AuthorityBar />
        <CollectionsSection />
        <HeritageSection />
        <ProcessSection />
        <PortfolioSection />
        <InstagramShowcaseSection />
      </main>
      <Footer />
    </div>
  );
}
