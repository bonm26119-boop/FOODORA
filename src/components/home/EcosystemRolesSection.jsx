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
    subtitle: 'Accounts Planned',
    description:
      'Browse sample restaurant listings. Accounts, ordering, and payments are planned.',
    cta: 'Browse Sample Kitchens',
    target: 'featured-restaurants',
  },
  {
    id: 'restaurants',
    icon: Store,
    title: 'For Restaurants',
    subtitle: 'Planned Dashboard',
    description:
      'Restaurant menus and order management are planned.',
    cta: 'Planned Owner Dashboard',
    notice: 'The restaurant owner dashboard is planned and unavailable in this demo.',
  },
  {
    id: 'delivery',
    icon: Bike,
    title: 'For Delivery Personnel',
    subtitle: 'Planned Delivery Tools',
    description:
      'Rider assignments and delivery tracking are planned.',
    cta: 'Planned Delivery Hub',
    notice: 'The delivery hub is planned and unavailable in this demo.',
  },
  {
    id: 'admin',
    icon: ShieldCheck,
    title: 'Platform Governance',
    subtitle: 'Planned Admin Tools',
    description:
      'Restaurant approvals and platform oversight are planned.',
    cta: 'Planned Admin Suite',
    notice: 'The admin suite is planned and unavailable in this demo.',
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
              Planned Marketplace Roles
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Planned Experiences for FOODORA Roles
            </h2>
          </div>
          <p className="text-sm text-injera/80 max-w-lg">
            Customer, restaurant, rider, and admin experiences are planned. This demo has no backend.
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
