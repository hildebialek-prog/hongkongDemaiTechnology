import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import StatisticsSection from "@/components/home/StatisticsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import PartnersSection from "@/components/home/PartnersSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <StatisticsSection />
      <WhyChooseUs />
      <ProcessSection />
      <TestimonialsSection />
      <PartnersSection />
      <CertificationsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
