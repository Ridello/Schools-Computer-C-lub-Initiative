import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { ImpactLedger } from '@/components/sections/ImpactLedger';
import { ProgramShowcase } from '@/components/sections/ProgramShowcase';
import { Services } from '@/components/sections/Services';
import { WhyScci } from '@/components/sections/WhyScci';
import { OpenChallenge } from '@/components/sections/OpenChallenge';
import { Events } from '@/components/sections/Events';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonial } from '@/components/sections/Testimonial';
import { Partners } from '@/components/sections/Partners';
import { CTA } from '@/components/sections/CTA';

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ImpactLedger />
        <ProgramShowcase />
        <Services />
        <WhyScci />
        <OpenChallenge />
        <Events />
        <Gallery />
        <Testimonial />
        <Partners />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
