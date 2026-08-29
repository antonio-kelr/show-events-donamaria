import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ForroSection from '@/components/ForroSection';
import BoateSection from '@/components/BoateSection';
import DrinksSection from '@/components/DrinksSection';
import PetiscosSection from '@/components/PetiscosSection';
import ScheduleBanner from '@/components/ScheduleBanner';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink-900 text-stone-100">
      <Navbar />
      <Hero />
      <ForroSection />
      <BoateSection />
      <DrinksSection />
      <PetiscosSection />
      <ScheduleBanner />
      <Footer />
    </div>
  );
}

export default App;
