import { usePageMeta } from '../hooks/usePageMeta';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { NewArrivals } from '../components/NewArrivals';
import { Bestsellers } from '../components/Bestsellers';
import { DenimPromoBanner } from '../components/DenimPromoBanner';
import { BuildTheLook } from '../components/BuildTheLook';
import { TrustBenefits } from '../components/TrustBenefits';
import { Newsletter } from '../components/Newsletter';
import { Footer } from '../components/Footer';
import { ScrollReveal } from '../components/ScrollReveal';

export function HomePage() {
  usePageMeta('Početna', 'KELI JEANS — moderan denim i premium svakodnevna odjeća. Više od 30 godina porodične tradicije u modi.');

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <AnnouncementBar />
      <Header />
      <main id="main-content" className="flex-grow">
        <HeroSection />
        <ScrollReveal><FeaturedCategories /></ScrollReveal>
        <ScrollReveal><NewArrivals /></ScrollReveal>
        <ScrollReveal><Bestsellers /></ScrollReveal>
        <ScrollReveal><DenimPromoBanner /></ScrollReveal>
        <ScrollReveal><BuildTheLook /></ScrollReveal>
        <ScrollReveal><TrustBenefits /></ScrollReveal>
        <ScrollReveal><Newsletter /></ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}