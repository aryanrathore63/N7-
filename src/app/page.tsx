import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import CoreBanking from "@/components/CoreBanking";
import DigitalBanking from "@/components/DigitalBanking";
import Insights from "@/components/Insights";
import CaseStudies from "@/components/CaseStudies";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#000d12]">
      <Navbar />
      <Hero />
      <Solutions />
      <CoreBanking />
      <DigitalBanking />
      <Insights />
      <CaseStudies />
      <Footer />
    </main>
  );
}
