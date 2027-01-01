import React, { useMemo, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/home/HeroSection';
import CategoryCarousel from './components/home/CategoryCarousel';
import FeaturedRestaurants from './components/home/FeaturedRestaurants';
import SignatureDishesSection from './components/home/SignatureDishesSection';
import HowItWorksSection from './components/home/HowItWorksSection';
import EcosystemRolesSection from './components/home/EcosystemRolesSection';
import Footer from './components/layout/Footer';
import { SAMPLE_RESTAURANTS } from './data/ethiopianMarketplace';
import { formatETB } from './utils/formatters';

export default function App() {
  const [selectedCity, setSelectedCity] = useState('Addis Ababa');
  const [selectedArea, setSelectedArea] = useState('Bole');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
  };

  const cityRestaurants = useMemo(
    () => SAMPLE_RESTAURANTS.filter((restaurant) => restaurant.city === selectedCity),
    [selectedCity]
  );

  const filteredRestaurants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return cityRestaurants.filter((restaurant) => {
      const matchesCategory =
        activeCategory === 'All' || restaurant.categories.includes(activeCategory);

      const matchesSearch =
        !query ||
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.area.toLowerCase().includes(query) ||
        restaurant.signatureNote.toLowerCase().includes(query) ||
        restaurant.categories.some((c) => c.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [cityRestaurants, activeCategory, searchQuery]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (categoryName) => {
    setActiveCategory(categoryName);
    setSearchQuery('');
    scrollToSection('featured-restaurants');
  };

  const handleQuickSearch = (term) => {
    setSearchQuery(term);
    scrollToSection('featured-restaurants');
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-injera text-charcoal">
      <Navbar
        selectedCity={selectedCity}
        selectedArea={selectedArea}
        onSelectLocation={(city, area) => {
          setSelectedCity(city);
          setSelectedArea(area);
          showToast(`Demo location set to ${area}, ${city}.`);
        }}
        onNavigateSection={scrollToSection}
        onPreviewNotice={showToast}
        cartCount={0}
        cartTotal={0}
      />

      <main className="flex-1">
        <HeroSection
          selectedCity={selectedCity}
          selectedArea={selectedArea}
          hasCityRestaurants={cityRestaurants.length > 0}
          sampleKitchenCount={cityRestaurants.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickSearch={handleQuickSearch}
        />

        <CategoryCarousel
          activeCategory={activeCategory}
          restaurants={cityRestaurants}
          onSelectCategory={handleSelectCategory}
        />

        <FeaturedRestaurants
          restaurants={filteredRestaurants}
          selectedCity={selectedCity}
          hasCityRestaurants={cityRestaurants.length > 0}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
          onInspectRestaurant={(restaurant) =>
            showToast(
              `${restaurant.name} (${restaurant.area}) is a sample listing. Full menus and ordering are not available in this demo.`
            )
          }
        />

        <SignatureDishesSection
          onPreviewDish={(dish) =>
            showToast(
              `${dish.name} (${formatETB(dish.price)}) is a sample dish. Dish details and cart are not available in this demo.`
            )
          }
        />

        <HowItWorksSection />

        <EcosystemRolesSection
          onNavigateSection={scrollToSection}
          onPreviewNotice={showToast}
        />
      </main>

      <Footer onNavigateSection={scrollToSection} />

      {/* Phase 1 Interactive Feedback Banner */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-2xl bg-charcoal text-injera px-4 py-3.5 shadow-elevated border border-spice/40 flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-spice shrink-0 mt-0.5" />
          <div className="flex-1 text-xs sm:text-sm leading-snug">
            <span className="font-bold text-white block mb-0.5">FOODORA Preview</span>
            {toastMessage}
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-injera/70 hover:text-white p-1"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
