import React, { useState } from 'react';
import { Star, Clock, MapPin, Bike, ArrowUpRight, Utensils } from 'lucide-react';
import { formatETB } from '../../utils/formatters';

export default function RestaurantCard({ restaurant, onInspectRestaurant }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-charcoal/10 shadow-sm hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Restaurant Visual Banner */}
      <div className="relative aspect-[16/10] bg-forest-800 overflow-hidden">
        {!imgFailed ? (
          <img
            src={restaurant.image}
            alt={restaurant.name}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-forest to-forest-900 text-injera p-4 text-center">
            <Utensils className="w-9 h-9 text-spice mb-2" />
            <span className="font-display font-bold text-sm">{restaurant.name}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/20" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-spice text-white shadow-sm">
            {restaurant.badge}
          </span>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-charcoal text-xs font-bold shadow-sm">
            <Star className="w-3.5 h-3.5 text-spice fill-spice" />
            <span>{restaurant.rating.toFixed(1)}</span>
            <span className="text-charcoal/50 font-medium">
              ({restaurant.reviewCount})
            </span>
          </span>
        </div>

        {/* Bottom Location Overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-injera">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-spice" />
            {restaurant.area}, {restaurant.city}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
              restaurant.isOpen
                ? 'bg-forest/90 text-injera border border-injera/20'
                : 'bg-charcoal/80 text-injera/70'
            }`}
          >
            {restaurant.isOpen ? 'Open Now' : 'Closed'}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg text-forest group-hover:text-spice-600 transition-colors">
            {restaurant.name}
          </h3>
          <p className="text-sm text-charcoal/70 mt-1.5 line-clamp-2 leading-relaxed">
            {restaurant.signatureNote}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {restaurant.categories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-1 rounded-full bg-injera text-charcoal/80 text-[11px] font-semibold"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3.5 border-t border-charcoal/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs font-semibold text-charcoal/75">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-forest" />
              {restaurant.deliveryTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Bike className="w-3.5 h-3.5 text-spice" />
              {formatETB(restaurant.deliveryFee)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onInspectRestaurant(restaurant)}
            className="inline-flex items-center gap-1 text-xs font-bold text-forest hover:text-spice-600 transition-colors"
          >
            <span>Preview</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
