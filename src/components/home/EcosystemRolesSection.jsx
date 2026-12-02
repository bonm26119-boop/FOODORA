import React from 'react';
import {
  ShoppingBag,
  Store,
  Bike,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

const PLATFORM_ROLES = [
  {
    id: 'customers',
    icon: ShoppingBag,
    title: 'For Customers',
    subtitle: 'Order in seconds',
    description:
      'Discover vetted local restaurants, enter exact neighborhood directions, and pay Cash on Delivery.',
    cta: 'Browse Kitchens',
    target: 'featured-restaurants',
  },
  {
    id: 'restaurants',
    icon: Store,
    title: 'For Restaurants',
    subtitle: 'Dedicated owner dashboard',
    description:
      'Manage your menu, ETB prices, dish availability, and incoming kitchen orders in one place.',
    cta: 'Phase 6 Dashboard',
    notice: 'Restaurant Owner Dashboard will be built in Phase 6.',
  },
  {
    id: 'delivery',
    icon: Bike,
    title: 'For Delivery Personnel',
    subtitle: 'Clear rider assignments',
    description:
      'View assigned orders, customer phone numbers, ETB delivery fees, and confirm completed drop-offs.',
    cta: 'Phase 7 Delivery Hub',
    notice: 'Delivery Management Hub will be built in Phase 7.',
  },
  {
    id: 'admin',
    icon: ShieldCheck,
    title: 'Platform Governance',
    subtitle: 'Admin oversight',
    description:
      'Approve partner restaurants, monitor platform orders, revenue in ETB, and delivery operations.',
    cta: 'Phase 8 Admin Suite',
    notice: 'Administrator Dashboard will be built in Phase 8.',
  },
];

export default function EcosystemRolesSection({ onNavigateSection, onPreviewNotice }) {
  return (
    <section
      id="ecosystem"
      className="py-14 sm:py-20 bg-forest text-injera tibeb-bg-dark relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-spice">
              One Connected Ethiopian Marketplace
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Built for Every Role on FOODORA
            </h2>
          </div>
          <p className="text-sm text-injera/80 max-w-lg">
            Four role-isolated experiences powered by clean architecture and Supabase Row Level Security.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLATFORM_ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.id}
                className="rounded-3xl bg-forest-800/80 border border-injera/15 p-6 flex flex-col justify-between gap-5 hover:border-spice/60 transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-spice/15 border border-spice/30 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-spice" />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-spice">
                    {role.subtitle}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">
                    {role.title}
                  </h3>
                  <p className="text-sm text-injera/80 mt-2 leading-relaxed">
                    {role.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    role.target
                      ? onNavigateSection(role.target)
                      : onPreviewNotice(role.notice)
                  }
                  className="inline-flex items-center gap-2 text-xs font-bold text-spice hover:text-white transition-colors self-start"
                >
                  <span>{role.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
