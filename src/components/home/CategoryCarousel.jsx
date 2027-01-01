import React from 'react';
import {
  Utensils,
  Flame,
  Beef,
  Zap,
  Pizza,
  Sandwich,
  Drumstick,
  UtensilsCrossed,
  Coffee,
  CakeSlice,
  LayoutGrid,
} from 'lucide-react';
import { FOOD_CATEGORIES } from '../../data/ethiopianMarketplace';

const ICON_MAP = {
  Utensils,
  Flame,
  Beef,
  Zap,
  Pizza,
  Sandwich,
  Drumstick,
  UtensilsCrossed,
  Coffee,
  CakeSlice,
};

export default function CategoryCarousel({
  activeCategory,
  restaurants,
  onSelectCategory,
}) {
  return (
    <section id="categories" className="py-12 sm:py-16 bg-injera">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-spice-600">
              Curated Ethiopian &amp; Urban Flavors
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest mt-1">
              Explore by Food Category
            </h2>
          </div>

          {activeCategory !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-charcoal/15 text-xs font-bold text-forest hover:border-spice transition-colors"
            >
              Show All Categories
            </button>
          )}
        </div>

        {/* Horizontal scroll on small screens, 5-column responsive grid on lg */}
        <div className="flex lg:grid lg:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`shrink-0 w-36 sm:w-44 lg:w-auto text-left p-4 rounded-2xl border transition-all duration-200 ${
              activeCategory === 'All'
                ? 'bg-forest text-injera border-forest shadow-soft'
                : 'bg-white text-charcoal border-charcoal/10 hover:border-spice/60 hover:-translate-y-0.5'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                activeCategory === 'All'
                  ? 'bg-spice text-white'
                  : 'bg-injera text-forest'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div className="font-display font-bold text-sm leading-snug">
              All Cuisines
            </div>
            <div
              className={`text-xs mt-1 ${
                activeCategory === 'All' ? 'text-injera/80' : 'text-charcoal/60'
              }`}
            >
              Every Ethiopian &amp; urban kitchen
            </div>
          </button>

          {FOOD_CATEGORIES.map((category) => {
            const IconComponent = ICON_MAP[category.icon] || Utensils;
            const isSelected = activeCategory === category.name;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.name)}
                className={`shrink-0 w-40 sm:w-48 lg:w-auto text-left p-4 rounded-2xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-forest text-injera border-forest shadow-soft'
                    : 'bg-white text-charcoal border-charcoal/10 hover:border-spice/60 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected
                        ? 'bg-spice text-white'
                        : 'bg-injera text-forest'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-injera/15 text-injera'
                        : 'bg-injera text-charcoal/70'
                    }`}
                  >
                    {
                      restaurants.filter((restaurant) =>
                        restaurant.categories.includes(category.name)
                      ).length
                    }
                  </span>
                </div>

                <div className="font-display font-bold text-sm leading-snug">
                  {category.name}
                </div>
                <div
                  className={`text-xs mt-1 line-clamp-1 ${
                    isSelected ? 'text-injera/80' : 'text-charcoal/60'
                  }`}
                >
                  {category.tagline}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
