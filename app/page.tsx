
import AIAssistantSection from "@/components/home/AIAssistantSection";
import ArticlesSection from "@/components/home/ArticlesSection";
import Hero from "@/components/home/Hero";
import MotherJourney from "@/components/home/MotherJourney";
import ServicesSection from "@/components/home/ServicesSection";
import PregnancyCareVideo from "@/components/home/PregnancyCareVideo";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <MotherJourney />
      <ArticlesSection />
      <AIAssistantSection />
      <ServicesSection/>
      <PregnancyCareVideo/>
      
    </main>
  );
}
