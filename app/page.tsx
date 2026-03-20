import { Hero } from '@/components/hero';
import { Features } from '@/components/features';
import { HowItWorks } from '@/components/how-it-works';
import { Roles } from '@/components/roles';
import { CTA } from '@/components/cta';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] text-white overflow-hidden">
      <Hero />
      <Features />
      <HowItWorks />
      <Roles />
      <CTA />
      <Footer />
    </main>
  );
}
