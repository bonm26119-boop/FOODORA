import React from 'react';
import { MapPinned, Utensils, Bike, Banknote } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: MapPinned,
    title: 'Select Your Area',
    description:
      'Pick your city and neighborhood — Bole, Kazanchis, Piassa, Sarbet, Hawassa, or Adama — to see kitchens delivering near you.',
  },
  {
    step: '02',
    icon: Utensils,
    title: 'Choose Meals in ETB',
    description:
      'Browse authentic Doro Wot, sizzling Tibs, Kitfo, pizza, or fresh Spris juices with transparent Ethiopian Birr pricing.',
  },
  {
    step: '03',
    icon: Bike,
    title: 'Track Delivery Status',
    description:
      'Follow clear delivery milestones from kitchen prep to Assigned, Picked Up, On the Way, and Delivered.',
  },
  {
    step: '04',
    icon: Banknote,
    title: 'Cash on Delivery',
    description:
      'Pay safely in cash when your order arrives at your door — with Telebirr & local mobile money support built into our roadmap.',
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
            From Kitchen Mesob to Your Doorstep
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 mt-2">
            Built around real Ethiopian neighborhoods, detailed drop-off instructions, and reliable Cash on Delivery.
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
