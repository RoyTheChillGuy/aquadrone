import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SolutionSection from "@/components/SolutionSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import FeaturesSection from "@/components/FeaturesSection";
import DashboardSection from "@/components/DashboardSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import UseCasesSection from "@/components/UseCasesSection";
import WhyUsSection from "@/components/WhyUsSection";
import PricingSection from "@/components/PricingSection";
import PaymentSection from "@/components/PaymentSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <SolutionSection />
    <AdvantagesSection />
    <FeaturesSection />
    <DashboardSection />
    <HowItWorksSection />
    <UseCasesSection />
    <WhyUsSection />
    <PricingSection />
    <PaymentSection />
    <FAQSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
