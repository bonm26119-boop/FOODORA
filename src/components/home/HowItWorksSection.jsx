import React from 'react';
import { MapPinned, Utensils, Bike, Banknote } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: MapPinned,
    title: 'Choose a Demo Location',
    description:
      'Browse sample restaurant listings by city and neighborhood.',
  },
  {
    step: '02',
    icon: Utensils,
    title: 'Browse Sample Dishes',
    description:
      'View sample dishes and ETB prices. Ordering is not available in this demo.',
  },
  {
    step: '03',
    icon: Bike,
    title: 'Planned: Delivery Tracking',
    description:
      'Delivery tracking is planned and is not available in this demo.',
  },
  {
    step: '04',
    icon: Banknote,
    title: 'Planned: Payments',
    description:
      'Cash on delivery and mobile payments are planned. Payments are not available in this demo.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-spice-600">
            Designed for Ethiopia
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest mt-1">
            Planned Delivery Flow
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 mt-2">
            Delivery tracking and payment options are planned; neither is available in this demo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-3xl bg-injera/75 border border-charcoal/10 p-6 hover:bg-injera transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-forest text-injera flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6 text-spice" />
                  </div>
                  <span className="font-display font-extrabold text-2xl text-forest/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-forest">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal/75 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
