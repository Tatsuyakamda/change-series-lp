import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import ValueSection from "./components/ValueSection";
import CatchesSection from "./components/CatchesSection";
import StrengthsSection from "./components/StrengthsSection";
import HonestSection from "./components/HonestSection";
import CompareSection from "./components/CompareSection";
import ProductsSection from "./components/ProductsSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <ValueSection />
      <CatchesSection />
      <StrengthsSection />
      <HonestSection />
      <CompareSection />
      <ProductsSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
