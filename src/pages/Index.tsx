import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Competencies from '@/components/Competencies';
import Expertise from '@/components/Expertise';
import TechStack from '@/components/TechStack';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Competencies />
      <Expertise />
      <TechStack />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
