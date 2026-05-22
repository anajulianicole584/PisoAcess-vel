import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BenefitsCards } from './components/BenefitsCards';
import { StatsSection } from './components/StatsSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { BenefitsSection } from './components/BenefitsSection';
import { ProductsSection } from './components/ProductsSection';
import { Sidebar } from './components/Sidebar';
import { WhereToUseSection } from './components/WhereToUseSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <Header />

      <main>
        <HeroSection />
        <BenefitsCards />
        <StatsSection />
        <SustainabilitySection />
        <BenefitsSection />

        <div className="max-w-[1400px] mx-auto px-6 py-12 bg-[#020617]">
          <div className="flex gap-8">
            <div className="flex-1">
              <ProductsSection />
            </div>
            <Sidebar />
          </div>
        </div>

        <WhereToUseSection />
      </main>

      <Footer />
    </div>
  );
}