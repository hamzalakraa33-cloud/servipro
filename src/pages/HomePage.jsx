
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import TopProvidersSection from '@/components/TopProvidersSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import AvailableCitiesSection from '@/components/AvailableCitiesSection';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>ServiPro - Trouvez le bon professionnel près de chez vous</title>
        <meta
          name="description"
          content="ServiPro est la plateforme de référence pour trouver des professionnels qualifiés et vérifiés près de chez vous. Plus de 12 000 prestataires en plomberie, électricité, jardinage, ménage et plus encore."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <HeroSection />
          
          <CategoriesSection />
          
          <TopProvidersSection />
          
          <HowItWorksSection />
          
          <AvailableCitiesSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
