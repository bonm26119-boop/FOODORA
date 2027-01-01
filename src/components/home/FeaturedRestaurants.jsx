import React from 'react';
import { Store, RotateCcw } from 'lucide-react';
import RestaurantCard from './RestaurantCard';

export default function FeaturedRestaurants({
  restaurants,
  selectedCity,
  hasCityRestaurants,
  activeCategory,
  searchQuery,
  onResetFilters,
  onInspectRestaurant,
}) {
  return (
    <section id="featured-restaurants" className="py-12 sm:py-16 bg-white/65 border-y border-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-spice-600">
              Handpicked Partners
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest mt-1">
              Featured Ethiopian Restaurants
            </h2>
            <p className="text-sm text-charcoal/70 mt-1">
              {!hasCityRestaurants
                ? `We are onboarding partner kitchens in ${selectedCity} — check back soon.`
                : activeCategory === 'All' && !searchQuery.trim()
                  ? `Trusted ${selectedCity} kitchens delivering hot meals with transparent ETB fees.`
                  : `Showing ${restaurants.length} matching restaurant${
                      restaurants.length === 1 ? '' : 's'
                    } in ${selectedCity}${
                      activeCategory !== 'All' ? ` • ${activeCategory}` : ''
                    }${searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}.`}
            </p>
          </div>

          {(activeCategory !== 'All' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-injera text-forest text-xs font-bold hover:bg-injera-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Filters
            </button>
          )}
        </div>

        {restaurants.length === 0 ? (
          <div className="rounded-3xl bg-white border border-charcoal/10 p-10 text-center max-w-xl mx-auto shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-injera text-forest flex items-center justify-center mx-auto mb-4">
              <Store className="w-7 h-7 text-spice" />
            </div>
            {!hasCityRestaurants ? (
              <>
                <h3 className="font-display font-bold text-xl text-forest">
                  Coming soon to {selectedCity}
                </h3>
                <p className="text-sm text-charcoal/70 mt-2">
                  We&apos;re onboarding partner kitchens in {selectedCity}. Switch back to{' '}
                  <strong>Addis Ababa</strong> to browse open restaurants.
                </p>
              </>
            ) : (
              <>
                <h3 className="font-display font-bold text-xl text-forest">
                  No matching restaurants found
                </h3>
                <p className="text-sm text-charcoal/70 mt-2">
                  Try searching for another dish like <strong>Doro Wot</strong>,{' '}
                  <strong>Tibs</strong>, or reset your category filter.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-injera text-sm font-bold hover:bg-forest-600 transition-colors"
                >
                  Reset Discovery Filters
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onInspectRestaurant={onInspectRestaurant}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
