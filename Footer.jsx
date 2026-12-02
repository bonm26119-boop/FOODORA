import React from 'react';
import { MapPin, Phone, Banknote, Smartphone } from 'lucide-react';
import FoodoraLogo from '../brand/FoodoraLogo';
import TibebPattern from '../brand/TibebPattern';

export default function Footer({ onNavigateSection }) {
  return (
    <footer className="bg-charcoal text-injera">
      <TibebPattern tone="light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <FoodoraLogo variant="dark" size="md" showTagline />
            <p className="text-sm text-injera/75 leading-relaxed">
              Connecting Ethiopian food lovers with beloved local kitchens, dedicated riders, and transparent ETB ordering.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-spice mb-3">
              Marketplace
            </h4>
            <ul className="space-y-2 text-sm text-injera/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('featured-restaurants')}
                  className="hover:text-spice transition-colors"
                >
                  Featured Restaurants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('categories')}
                  className="hover:text-spice transition-colors"
                >
                  Food Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('signature-dishes')}
                  className="hover:text-spice transition-colors"
                >
                  Signature Dishes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('how-it-works')}
                  className="hover:text-spice transition-colors"
                >
                  How Delivery Works
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-spice mb-3">
              Ethiopian Cities
            </h4>
            <ul className="space-y-2 text-sm text-injera/80">
              <li className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-spice shrink-0" />
                Addis Ababa (Bole, Kazanchis, Piassa, Sarbet)
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-spice shrink-0" />
                Adama &amp; Hawassa
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-spice shrink-0" />
                Bahir Dar
              </li>
              <li className="inline-flex items-center gap-2 pt-1">
                <Phone className="w-3.5 h-3.5 text-spice shrink-0" />
                Support: +251 11 000 4500
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-spice mb-3">
              Payment Methods
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10">
                <Banknote className="w-5 h-5 text-spice shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Cash on Delivery</div>
                  <div className="text-[11px] text-injera/65">Available across all orders in ETB</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10 opacity-80">
                <Smartphone className="w-5 h-5 text-injera/70 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-injera">Telebirr &amp; Mobile Pay</div>
                  <div className="text-[11px] text-injera/60">Architecture ready — coming soon</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-injera/60">
          <p>© {new Date().getFullYear()} FOODORA Ethiopia. Your Cravings, Our Delivery.</p>
          <p>Prices shown in Ethiopian Birr (ETB) • Phase 1 Brand &amp; Homepage</p>
        </div>
      </div>
    </footer>
  );
}
