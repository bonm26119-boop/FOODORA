import React, { useState } from 'react';
import { Flame, Clock, Sparkles, Utensils } from 'lucide-react';
import { SAMPLE_RESTAURANTS, SIGNATURE_DISHES } from '../../data/ethiopianMarketplace';
import { formatETB } from '../../utils/formatters';

function DishImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-forest to-charcoal text-injera p-4 text-center">
        <Utensils className="w-8 h-8 text-spice mb-2" />
        <span className="font-display text-xs font-semibold">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
  );
}

export default function SignatureDishesSection({
  selectedCity,
  cityRestaurants,
  onAddDishToCart,
}) {
  const availableRestaurantIds = new Set(cityRestaurants.map((restaurant) => restaurant.id));
  const canAddDish = (dish) => {
    const restaurant = SAMPLE_RESTAURANTS.find(
      (sampleRestaurant) => sampleRestaurant.name === dish.restaurantName
    );
    return restaurant && availableRestaurantIds.has(restaurant.id);
  };
  const hasUnavailableDishes = SIGNATURE_DISHES.some((dish) => !canAddDish(dish));

  return (
    <section id="signature-dishes" className="py-12 sm:py-16 bg-injera tibeb-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-spice-600">
              <Sparkles className="w-3.5 h-3.5" />
              Sample Dishes from Addis Ababa
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest mt-1">
              Signature Ethiopian Cravings
            </h2>
          </div>
          <p className="text-sm text-charcoal/70 max-w-md">
            Sample dish descriptions and prices; ordering is not available in this demo.
          </p>
        </div>

        {hasUnavailableDishes && (
          <p id="dish-availability-note" className="text-sm text-charcoal/70 mb-5">
            {cityRestaurants.length === 0
              ? `No sample restaurants are listed in ${selectedCity}; adding dishes is disabled.`
              : `Some dishes do not have a sample restaurant listing in ${selectedCity}; adding those dishes is disabled.`}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNATURE_DISHES.map((dish) => {
            const isAvailable = canAddDish(dish);
            return (
              <div
                key={dish.id}
                className="group bg-white rounded-3xl overflow-hidden border border-charcoal/10 shadow-sm hover:shadow-elevated transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-forest-800 overflow-hidden">
                  <DishImage src={dish.image} alt={dish.name} />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal/80 backdrop-blur-sm text-[11px] font-semibold text-injera">
                    {dish.category}
                  </div>
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-spice text-white font-display font-extrabold text-sm shadow-md">
                    {formatETB(dish.price)}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-spice-600">
                      {dish.restaurantName}
                    </div>
                    <h3 className="font-display font-bold text-lg text-forest mt-0.5 leading-snug">
                      {dish.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/70 mt-2 line-clamp-3 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-charcoal/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold text-charcoal/70">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-forest" />
                        {dish.prepTime}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-spice" />
                        {dish.spiceLevel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddDishToCart(dish)}
                      disabled={!isAvailable}
                      aria-label={`Add ${dish.name} to cart`}
                      aria-describedby={!isAvailable ? 'dish-availability-note' : undefined}
                      className="px-3 py-1.5 rounded-full bg-forest text-injera hover:bg-spice disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs font-bold"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
