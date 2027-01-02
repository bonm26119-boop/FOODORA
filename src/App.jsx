import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/home/HeroSection';
import CategoryCarousel from './components/home/CategoryCarousel';
import FeaturedRestaurants from './components/home/FeaturedRestaurants';
import SignatureDishesSection from './components/home/SignatureDishesSection';
import HowItWorksSection from './components/home/HowItWorksSection';
import EcosystemRolesSection from './components/home/EcosystemRolesSection';
import Footer from './components/layout/Footer';
import CartPanel from './components/cart/CartPanel';
import { SAMPLE_RESTAURANTS, SIGNATURE_DISHES } from './data/ethiopianMarketplace';

const CART_STORAGE_KEY = 'foodora-cart';
const MAX_DISH_QUANTITY = 99;
const SIGNATURE_DISHES_BY_ID = new Map(
  SIGNATURE_DISHES.map((dish) => [dish.id, dish])
);

function findRestaurantForDish(dish) {
  return SAMPLE_RESTAURANTS.find((restaurant) => restaurant.name === dish.restaurantName);
}

function loadCartItems() {
  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart === null) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      console.warn('Saved cart data has an invalid format; starting with an empty cart.');
      return [];
    }

    const quantitiesByDish = new Map();
    let ignoredEntry = false;

    parsedCart.forEach((entry) => {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        ignoredEntry = true;
        return;
      }

      const dish =
        typeof entry.dishId === 'string'
          ? SIGNATURE_DISHES_BY_ID.get(entry.dishId)
          : undefined;
      if (
        !dish ||
        !findRestaurantForDish(dish) ||
        !Number.isSafeInteger(entry.quantity) ||
        entry.quantity < 1
      ) {
        ignoredEntry = true;
        return;
      }

      const nextQuantity =
        (quantitiesByDish.get(dish.id) || 0) +
        Math.min(entry.quantity, MAX_DISH_QUANTITY);
      quantitiesByDish.set(dish.id, Math.min(nextQuantity, MAX_DISH_QUANTITY));
    });

    if (ignoredEntry) {
      console.warn('Invalid saved cart entries were ignored.');
    }

    return Array.from(quantitiesByDish, ([dishId, quantity]) => ({
      dishId,
      quantity,
    }));
  } catch (error) {
    console.warn('Could not read the saved cart from localStorage.', error);
    return [];
  }
}

export default function App() {
  const [selectedCity, setSelectedCity] = useState('Addis Ababa');
  const [selectedArea, setSelectedArea] = useState('Bole');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const [cartItems, setCartItems] = useState(loadCartItems);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartButtonRef = useRef(null);

  useEffect(() => {
    const savedCart = JSON.stringify(
      cartItems.map(({ dishId, quantity }) => ({ dishId, quantity }))
    );

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, savedCart);
    } catch (error) {
      console.warn('Could not save the cart to localStorage.', error);
    }
  }, [cartItems]);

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

  const cartLines = useMemo(
    () =>
      cartItems.map(({ dishId, quantity }) => {
        const dish = SIGNATURE_DISHES_BY_ID.get(dishId);
        return {
          dish,
          restaurant: findRestaurantForDish(dish),
          quantity,
        };
      }),
    [cartItems]
  );

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cartLines.reduce(
    (total, item) => total + item.dish.price * item.quantity,
    0
  );
  const deliveryFeeBreakdown = useMemo(() => {
    const feesByRestaurant = new Map();
    cartLines.forEach(({ restaurant }) => {
      feesByRestaurant.set(restaurant.id, {
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        fee: restaurant.deliveryFee,
      });
    });
    return Array.from(feesByRestaurant.values());
  }, [cartLines]);
  const deliveryFeeTotal = deliveryFeeBreakdown.reduce(
    (total, item) => total + item.fee,
    0
  );
  const cartTotal = cartSubtotal + deliveryFeeTotal;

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

  const handleAddDishToCart = (dish) => {
    if (cityRestaurants.length === 0) {
      showToast(`No sample restaurants are listed in ${selectedCity}; adding is unavailable.`);
      return;
    }

    const restaurant = findRestaurantForDish(dish);
    if (
      !restaurant ||
      restaurant.city !== selectedCity ||
      !cityRestaurants.some((cityRestaurant) => cityRestaurant.id === restaurant.id)
    ) {
      showToast(`No sample restaurant listing for ${dish.restaurantName} in ${selectedCity}.`);
      return;
    }

    const existingItem = cartItems.find((item) => item.dishId === dish.id);
    if (existingItem?.quantity >= MAX_DISH_QUANTITY) {
      showToast(`The maximum quantity per dish is ${MAX_DISH_QUANTITY}.`);
      return;
    }

    setCartItems((items) => {
      const existingItem = items.find((item) => item.dishId === dish.id);
      if (existingItem) {
        return items.map((item) =>
          item.dishId === dish.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, MAX_DISH_QUANTITY),
              }
            : item
        );
      }

      return [...items, { dishId: dish.id, quantity: 1 }];
    });
    showToast(`Added ${dish.name} to the sample cart.`);
  };

  const handleIncreaseCartItem = (dishId) => {
    setCartItems((items) =>
      items.map((item) =>
        item.dishId === dishId
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_DISH_QUANTITY) }
          : item
      )
    );
  };

  const handleDecreaseCartItem = (dishId) => {
    setCartItems((items) =>
      items.flatMap((item) => {
        if (item.dishId !== dishId) return [item];
        if (item.quantity <= 1) return [];
        return [{ ...item, quantity: item.quantity - 1 }];
      })
    );
  };

  const handleRemoveCartItem = (dishId) => {
    setCartItems((items) => items.filter((item) => item.dishId !== dishId));
  };

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-injera text-charcoal">
      <Navbar
        selectedCity={selectedCity}
        selectedArea={selectedArea}
        cartButtonRef={cartButtonRef}
        onCartOpen={() => setIsCartOpen(true)}
        onSelectLocation={(city, area) => {
          setSelectedCity(city);
          setSelectedArea(area);
          showToast(`Demo location set to ${area}, ${city}.`);
        }}
        onNavigateSection={scrollToSection}
        onPreviewNotice={showToast}
        cartCount={cartCount}
        cartTotal={cartTotal}
      />

      <CartPanel
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        returnFocusRef={cartButtonRef}
        items={cartLines}
        maxQuantity={MAX_DISH_QUANTITY}
        subtotal={cartSubtotal}
        deliveryFeeBreakdown={deliveryFeeBreakdown}
        deliveryFees={deliveryFeeTotal}
        total={cartTotal}
        hasCityRestaurants={cityRestaurants.length > 0}
        onIncrease={handleIncreaseCartItem}
        onDecrease={handleDecreaseCartItem}
        onRemove={handleRemoveCartItem}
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
          selectedCity={selectedCity}
          cityRestaurants={cityRestaurants}
          onAddDishToCart={handleAddDishToCart}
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
