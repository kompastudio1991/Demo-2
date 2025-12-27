import { Home, Hammer, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onNavigateToGallery: (page: 'basement-gallery' | 'remodeling-gallery') => void;
}

export default function Services({ onNavigateToGallery }: ServicesProps) {
  const services = [
    {
      icon: Home,
      title: 'Basement Development',
      description: 'Complete basement transformation and design services, from initial planning to final custom finishes—creating safe, functional, and beautifully designed living spaces.',
      features: ['Full Legal Basement Suite', 'Architectural Design & Space Planning', 'Permit Handling'],
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      galleryPage: 'basement-gallery' as const
    },
    {
      icon: Hammer,
      title: 'Home Remodeling',
      description: 'Full-service home remodeling solutions from concept to completion, transforming your existing space.',
      features: ['Kitchen Remodeling', 'Bathroom Renovations', 'Flooring and Tiling', 'Complete Home Updates'],
      image: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=800',
      galleryPage: 'remodeling-gallery' as const
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive basement development and renovation solutions customized to meet your unique needs and preferences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                    <service.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                </div>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-amber-600"></div>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigateToGallery(service.galleryPage)}
                  className="text-amber-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  View Gallery
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
