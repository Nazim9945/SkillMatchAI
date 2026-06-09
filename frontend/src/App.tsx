import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import FeatureSection from "./components/Feature";
import Pricing from "./components/PricingSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-neutral-50 flex flex-col">
      <div className="absolute h-70 w-full bg-sky-200 inset-0 blur-3xl "></div>

      <Navbar />
      <HeroSection />
      <FeatureSection/>
      <Pricing/>
      <Footer/>

    </div>
  );
}
export default App;
