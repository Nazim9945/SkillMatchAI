import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="relative min-h-screen bg-neutral-50 flex flex-col">
      <div className="absolute h-70 w-full bg-sky-200 inset-0 blur-3xl "></div>

      <Navbar />
      <HeroSection />

    </div>
  );
}
export default App;
