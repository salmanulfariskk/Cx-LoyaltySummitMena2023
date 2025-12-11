import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FloatingCTA } from "@/components/FloatingCTA";
import { StatsBar } from "@/components/StatsBar";
import { EventOverview } from "@/components/EventOverview";
import { SpeakersSpotlight } from "@/components/SpeakersSpotlight";
import { WhoYouMeet } from "@/components/WhoYouMeet";
import { TopicHighlights } from "@/components/TopicHighlights";
import { Schedule } from "@/components/Schedule";
import { IndustryFilters } from "@/components/IndustryFilters";
import { WhyAttend } from "@/components/WhyAttend";
import { ClientLogos } from "@/components/ClientLogos";
import { Sponsorship } from "@/components/Sponsorship";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <StatsBar />
        <EventOverview />
        <SpeakersSpotlight />
        <WhoYouMeet />
        <TopicHighlights />
        <Schedule />
        <IndustryFilters />
        <WhyAttend />
        <ClientLogos />
        <Sponsorship />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Index;
