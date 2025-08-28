import HeroSection from '@/components/HeroSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import ClientsSlider from '@/components/ClientsSlider';
import TrustedSection from '@/components/TrustedSection';
import ContactSection from '@/components/ContactSection';
import ProductsSection from '@/components/OurProducts';

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <WhyChooseUs />
      <ProductsSection />
      <ClientsSlider />
      <TrustedSection />
      <ContactSection />
    </div>
  );
};

export default Index;
