import FeatureSection from "@/components/Feature";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";

import Pricing from "@/components/PricingSection";


const Homepage = () => {
  return (
    <div className="relative min-h-screen bg-neutral-50 flex flex-col">
      <div className="absolute h-70 w-full bg-sky-200 inset-0 blur-3xl "></div>

     
      <HeroSection />
      <FeatureSection />
      <Pricing />
      <Footer />
    </div>
  );
}

export default Homepage