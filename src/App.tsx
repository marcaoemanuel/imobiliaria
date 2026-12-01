import { useMemo, useState } from 'react';
import {
  PROPERTIES,
  PropertyCategory,
  PropertyListing,
  TransactionPurpose,
} from './data/properties';
import { Header } from './components/Header';
import { Hero, SearchFilterValues } from './components/Hero';
import { FeaturedProperties } from './components/FeaturedProperties';
import { PropertyModal } from './components/PropertyModal';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    PropertyCategory | 'Todos'
  >('Todos');
  const [selectedPurpose, setSelectedPurpose] = useState<
    TransactionPurpose | 'Todos'
  >('Todos');
  const [selectedRegion, setSelectedRegion] =
    useState<string>('Todas as regiões');
  const [inspectedProperty, setInspectedProperty] =
    useState<PropertyListing | null>(null);
  const [contactInterest, setContactInterest] = useState<string | undefined>(
    undefined,
  );
  const [contactMessage, setContactMessage] = useState<string | undefined>(
    undefined,
  );

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      const matchesPurpose =
        selectedPurpose === 'Todos' || property.purpose === selectedPurpose;
      const matchesCategory =
        selectedCategory === 'Todos' || property.category === selectedCategory;
      const matchesRegion =
        selectedRegion === 'Todas as regiões' ||
        property.regionKey === selectedRegion;
      return matchesPurpose && matchesCategory && matchesRegion;
    });
  }, [selectedCategory, selectedPurpose, selectedRegion]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearch = (filters: SearchFilterValues) => {
    setSelectedPurpose(filters.purpose);
    setSelectedCategory(filters.category);
    setSelectedRegion(filters.region);
    scrollToSection('imoveis');
  };

  const handleHeaderPurposeSelect = (purpose: TransactionPurpose | 'Todos') => {
    setSelectedPurpose(purpose);
    setSelectedCategory('Todos');
    setSelectedRegion('Todas as regiões');
  };

  const handleResetFilters = () => {
    setSelectedPurpose('Todos');
    setSelectedCategory('Todos');
    setSelectedRegion('Todas as regiões');
  };

  const handleInquireFromProperty = (property: PropertyListing) => {
    setInspectedProperty(null);
    setContactInterest(
      property.purpose === 'Comprar' ? 'Comprar imóvel' : 'Alugar imóvel',
    );
    setContactMessage(
      `Olá! Gostaria de receber mais informações ilustrativas sobre o imóvel "${property.title}" (${property.codePlaceholder}) em ${property.neighborhood}.`,
    );
    scrollToSection('contato');
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#14221D]">
      <Header
        onSelectPurpose={handleHeaderPurposeSelect}
        onScrollToSection={scrollToSection}
      />

      <main>
        <Hero
          onSearchSubmit={handleHeroSearch}
          onExploreClick={() => scrollToSection('imoveis')}
          onContactClick={() => scrollToSection('contato')}
        />

        <FeaturedProperties
          properties={filteredProperties}
          selectedCategory={selectedCategory}
          selectedPurpose={selectedPurpose}
          selectedRegion={selectedRegion}
          onCategoryChange={setSelectedCategory}
          onPurposeChange={setSelectedPurpose}
          onResetFilters={handleResetFilters}
          onInspectProperty={setInspectedProperty}
        />

        <AboutSection onContactClick={() => scrollToSection('contato')} />

        <ServicesSection />

        <WhyChooseUs />

        <GallerySection />

        <ContactSection
          preselectedInterest={contactInterest}
          preselectedMessage={contactMessage}
        />
      </main>

      <Footer
        onSelectPurpose={handleHeaderPurposeSelect}
        onScrollToSection={scrollToSection}
      />

      <PropertyModal
        property={inspectedProperty}
        onClose={() => setInspectedProperty(null)}
        onInquire={handleInquireFromProperty}
      />
    </div>
  );
}
