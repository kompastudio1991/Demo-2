import { CheckCircle } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const benefits = [
    'Comprehensive service from design through finishing',
    'Constant communication throughout your project',
    'On-time, on-budget project completion',
    'Customized solutions for unique needs',
    'Expert craftsmanship and quality materials',
    'Free consultation and transparent pricing',
  ];

  return (
    <section id="home" className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto">
          <div>
            <div className="mb-8 rounded-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Beautiful finished basement with fireplace"
                className="w-full h-auto object-cover max-h-96"
              />
            </div>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Kompas Studio specializes in basement development and home remodeling, transforming underutilized spaces into beautifully crafted, highly functional living areas. From custom-designed basements to full house renovations, we approach every project with meticulous attention to detail and a commitment to personalized design—delivering results tailored to your lifestyle and vision.
            </p>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Our team stays in constant communication with our customers until the job is done, ensuring your complete satisfaction with every project milestone.
            </p>

            <div className="space-y-4 mb-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-amber-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-slate-700 text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            <button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all"
            >
              Start Your Project Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
