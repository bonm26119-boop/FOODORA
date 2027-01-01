import React, { useState } from 'react';
import {
  MapPin,
  ShoppingBag,
  Menu,
  X,
  User,
  ChevronDown,
  Search,
} from 'lucide-react';
import FoodoraLogo from '../brand/FoodoraLogo';
import TibebPattern from '../brand/TibebPattern';
import { DELIVERY_CITIES } from '../../data/ethiopianMarketplace';
import { formatETB } from '../../utils/formatters';

export default function Navbar({
  selectedCity,
  selectedArea,
  cartButtonRef,
  onCartOpen,
  onSelectLocation,
  onNavigateSection,
  onPreviewNotice,
  cartCount = 0,
  cartTotal = 0,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Restaurants', target: 'featured-restaurants' },
    { label: 'Categories', target: 'categories' },
    { label: 'Signature Dishes', target: 'signature-dishes' },
    { label: 'How It Works', target: 'how-it-works' },
    { label: 'Partner', target: 'ecosystem' },
  ];

  const handleLinkClick = (target) => {
    setMobileMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-injera/95 backdrop-blur-md border-b border-charcoal/10">
      <TibebPattern />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group focus:outline-none"
          >
            <FoodoraLogo variant="light" size="md" showTagline />
          </a>

          {/* Location Selector (Desktop & Tablet) */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setLocationMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-charcoal/10 hover:border-spice/60 shadow-sm text-sm transition-all"
              aria-expanded={locationMenuOpen}
            >
              <MapPin className="w-4 h-4 text-spice shrink-0" />
              <span className="font-semibold text-forest">{selectedCity}</span>
              <span className="text-charcoal/40">•</span>
              <span className="text-charcoal/80 max-w-[120px] truncate">{selectedArea}</span>
              <ChevronDown className="w-3.5 h-3.5 text-charcoal/50" />
            </button>

            {locationMenuOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white shadow-elevated border border-charcoal/10 p-3 z-50">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50 px-2 pb-2">
                  Choose Demo Location
                </p>
                <div className="max-h-72 overflow-y-auto space-y-2">
                  {DELIVERY_CITIES.map((cityObj) => (
                    <div key={cityObj.city} className="rounded-xl bg-injera/60 p-2">
                      <div className="text-xs font-bold text-forest px-1 mb-1.5">
                        {cityObj.city}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cityObj.areas.map((area) => {
                          const active =
                            selectedCity === cityObj.city && selectedArea === area;
                          return (
                            <button
                              key={area}
                              type="button"
                              onClick={() => {
                                onSelectLocation(cityObj.city, area);
                                setLocationMenuOpen(false);
                              }}
                              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                                active
                                  ? 'bg-forest text-injera'
                                  : 'bg-white text-charcoal hover:bg-spice/15 hover:text-spice-700'
                              }`}
                            >
                              {area}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Primary Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="text-sm font-semibold text-charcoal/80 hover:text-forest transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-spice hover:after:w-full after:transition-all"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('hero-search')}
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-charcoal/10 text-charcoal/75 hover:text-forest hover:border-forest/30 transition-colors"
              aria-label="Search food or restaurants"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              ref={cartButtonRef}
              onClick={onCartOpen}
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-forest text-injera hover:bg-forest-600 transition-all shadow-sm text-sm font-semibold"
            >
              <ShoppingBag className="w-4 h-4 text-spice" />
              <span className="hidden sm:inline">Cart</span>
              <span className="px-1.5 py-0.5 rounded-full bg-spice text-white text-xs font-bold leading-none">
                {cartCount}
              </span>
              <span className="hidden xl:inline text-xs text-injera/80 border-l border-injera/20 pl-2">
                {formatETB(cartTotal)}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onPreviewNotice(
                  'Accounts and sign-in are planned and unavailable in this demo.'
                )
              }
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-forest/25 text-forest hover:bg-forest/5 font-semibold text-sm transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-charcoal/10 text-forest"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-charcoal/10 px-4 py-4 space-y-4 shadow-elevated max-h-[calc(100dvh-6rem)] overflow-y-auto">
          {/* Mobile Location Picker */}
          <div className="rounded-2xl bg-injera p-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
              <MapPin className="w-3.5 h-3.5 text-spice shrink-0" />
              <span>
                Delivering to: {selectedCity} • {selectedArea}
              </span>
            </div>
            <div className="space-y-2">
              {DELIVERY_CITIES.map((cityObj) => (
                <div key={cityObj.city} className="rounded-xl bg-white/70 p-2">
                  <div className="text-xs font-bold text-forest px-1 mb-1.5">
                    {cityObj.city}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cityObj.areas.map((area) => {
                      const active =
                        selectedCity === cityObj.city && selectedArea === area;
                      return (
                        <button
                          key={area}
                          type="button"
                          onClick={() => {
                            onSelectLocation(cityObj.city, area);
                            setMobileMenuOpen(false);
                          }}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-forest text-injera'
                              : 'bg-white text-charcoal/80 hover:bg-spice/15 hover:text-spice-700'
                          }`}
                        >
                          {area}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="w-full text-left px-3 py-2.5 rounded-xl font-semibold text-charcoal hover:bg-injera hover:text-forest transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-charcoal/10 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPreviewNotice('Accounts and sign-in are planned and unavailable in this demo.');
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-forest text-injera font-semibold text-sm"
            >
              <User className="w-4 h-4" />
              Sign In / Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
