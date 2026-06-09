import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import FeatureSection from "./components/Feature";

function App() {
  return (
    <div className="relative min-h-screen bg-neutral-50 flex flex-col">
      <div className="absolute h-70 w-full bg-sky-200 inset-0 blur-3xl "></div>

      <Navbar />
      <HeroSection />
      <FeatureSection/>

    </div>
  );
}
export default App;
