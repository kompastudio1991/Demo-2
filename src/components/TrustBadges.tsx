import { Award, Shield, Clock } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    { icon: Award, text: 'Licensed & Insured' },
    { icon: Shield, text: 'Quality Guaranteed' },
    { icon: Clock, text: 'On-Time Completion' },
  ];

  return (
    <section className="py-8 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center justify-center gap-3">
              <badge.icon className="text-amber-600" size={24} />
              <span className="font-medium text-slate-700">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
