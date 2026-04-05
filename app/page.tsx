import HeroSection from './components/home/HeroSection';
import InsightsSection from './components/home/InsightsSection';
import GuidanceSection from './components/home/GuidanceSection';
import ChatBotSection from './components/home/ChatBotSection';
import FacilitiesSection from './components/home/FacilitiesSection';
import FooterSection from './components/home/FooterSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ChatBotSection />
      <GuidanceSection />
      <FacilitiesSection />
      <InsightsSection />
      <FooterSection />
    </main>
  );
}