import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { formatETB } from '../../utils/formatters';

const POPULAR_CRAVINGS = ['Doro Wot', 'Derek Tibs', 'Kitfo', 'Beyaynetu', 'Pizza', 'Spris Juice'];

export default function HeroSection({
  selectedCity,
  selectedArea,
  hasCityRestaurants,
  sampleKitchenCount,
  searchQuery,
  onSearchChange,
  onQuickSearch,
}) {
  const [heroImgError, setHeroImgError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(searchQuery);
  };

  return (
    <section
      id="hero-search"
      className="relative overflow-hidden bg-forest text-injera tibeb-bg-dark"
    >
      {/* Ambient radial warmth */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-spice/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-forest-400/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Search Column */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-injera/10 border border-injera/20 text-xs sm:text-sm font-semibold text-injera">
              <Sparkles className="w-4 h-4 text-spice" />
              <span>FOODORA Food Demo</span>
            </div>

            <p className="inline-block rounded-xl bg-injera/10 border border-injera/20 px-3.5 py-2 text-xs sm:text-sm font-semibold text-injera">
              Demo only: listings are samples. Orders and payments are not available yet.
            </p>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-injera">
                Your Cravings,{' '}
                <span className="text-spice inline-block">Our Delivery.</span>
              </h1>
              <p className="text-base sm:text-lg text-injera/85 max-w-2xl leading-relaxed">
                {hasCityRestaurants ? (
                  <>
                    Browse sample dishes such as{' '}
                    <strong className="text-white font-semibold">Doro Wot</strong>,{' '}
                    <strong className="text-white font-semibold">Derek Tibs</strong>, pizza, and{' '}
                    <strong className="text-white font-semibold">Spris juice</strong> in sample listings for{' '}
                    <span className="text-spice font-semibold">{selectedCity}</span>.
                  </>
                ) : (
                  <>
                    no sample restaurant listings are available in{' '}
                    <span className="text-spice font-semibold">{selectedCity}</span>.
                  </>
                )}
              </p>
            </div>

            {/* Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-2 shadow-elevated flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-2xl"
            >
              <div className="flex items-center gap-2.5 px-3 py-2 sm:border-r border-charcoal/10 text-charcoal shrink-0">
                <MapPin className="w-4 h-4 text-spice shrink-0" />
                <span className="text-sm font-semibold whitespace-nowrap">
                  {selectedArea}, {selectedCity}
                </span>
              </div>

              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-4 h-4 text-charcoal/45 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search Doro Wot, Kitfo, restaurants..."
                  className="w-full py-2 text-sm sm:text-base text-charcoal placeholder:text-charcoal/45 focus:outline-none bg-transparent"
                  aria-label="Search Ethiopian dishes or restaurants"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-spice hover:bg-spice-500 text-white font-bold text-sm sm:text-base transition-all shadow-spice shrink-0"
              >
                <span>Find Food</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Craving Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-injera/60 mr-1">
                Try a sample search:
              </span>
              {POPULAR_CRAVINGS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onQuickSearch(term)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold bg-injera/10 hover:bg-spice text-injera hover:text-white border border-injera/15 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-3 max-w-lg border-t border-injera/15">
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  {sampleKitchenCount}
                </div>
                <div className="text-xs text-injera/75">
                  Sample Kitchen{sampleKitchenCount === 1 ? '' : 's'}
                </div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-spice">
                  25–40m
                </div>
                <div className="text-xs text-injera/75">Sample Delivery Time</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  Planned
                </div>
                <div className="text-xs text-injera/75">Cash on Delivery</div>
              </div>
            </div>
          </div>

          {/* Right Visual Feast Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-injera/20 shadow-elevated bg-forest-800 aspect-[4/4.2] sm:aspect-[16/11] lg:aspect-[4/4.4]">
              {!heroImgError ? (
                <img
                  src="/images/hero-feast.jpg"
                  alt="Sample Ethiopian injera, Doro Wot, Misir Wot, and Beyaynetu served on a woven Mesob"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-forest-700 via-forest-800 to-charcoal">
                  <Flame className="w-12 h-12 text-spice mb-3" />
                  <p className="font-display text-xl font-bold text-injera">
                    Sample Mesob Feast
                  </p>
                  <p className="text-sm text-injera/70 mt-1">
                    Fresh Red Teff Injera • Doro Wot • Beyaynetu
                  </p>
                </div>
              )}

              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />

              {hasCityRestaurants && (
                /* Top Floating Badge */
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal/80 backdrop-blur-md text-xs font-semibold text-injera border border-white/10">
                    <Clock className="w-3.5 h-3.5 text-spice" />
                    <span>Sample: 25–35 min</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-spice text-white text-xs font-bold shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Planned: Cash on Delivery</span>
                  </div>
                </div>
              )}

              {/* Bottom Floating Dish Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-injera/95 backdrop-blur-md p-4 text-charcoal shadow-elevated border border-white/60 animate-float-slow">
                {hasCityRestaurants ? (
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-spice-600">
                        Sample Platter
                      </span>
                      <h2 className="font-display font-bold text-base sm:text-lg text-forest leading-tight">
                        Royal Doro Wot &amp; Beyaynetu
                      </h2>
                      <p className="text-xs text-charcoal/70 mt-0.5">
                        Yod Abyssinia Kitchen • 100% Red Teff Injera
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display font-extrabold text-lg text-forest">
                        {formatETB(540)}
                      </div>
                      <div className="text-[11px] font-medium text-charcoal/60">
                        Delivery {formatETB(60)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="font-display font-bold text-base sm:text-lg text-forest leading-tight">
                    Coming soon to {selectedCity}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
