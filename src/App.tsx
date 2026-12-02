import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { SERVICES } from './data/agencyData';

export function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [projectDescription, setProjectDescription] = useState('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('enquiry-name');
        nameInput?.focus({ preventScroll: true });
      }, 500);
    }
  };

  const handleSelectService = (serviceTitle: string, packageLabel = '') => {
    setSelectedService(serviceTitle);
    if (packageLabel) {
      setProjectDescription((prev) =>
        prev.trim()
          ? prev
          : `Interested in ${packageLabel}. Please share timeline and next steps.`
      );
    }
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#071426] text-white">
      <Loader />
      <Navbar onGetQuote={scrollToContact} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection onSelectService={handleSelectService} />
        <PortfolioSection />
        <WhyChooseUsSection />
        <ContactSection
          service={selectedService}
          onServiceChange={setSelectedService}
          description={projectDescription}
          onDescriptionChange={setProjectDescription}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
