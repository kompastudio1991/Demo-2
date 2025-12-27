import { CheckCircle } from 'lucide-react';

export default function About() {
  const benefits = [
    'Comprehensive service from design through finishing',
    'Constant communication throughout your project',
    'On-time, on-budget project completion',
    'Customized solutions for unique needs',
    'Expert craftsmanship and quality materials',
    'Free consultation and transparent pricing',
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Why Choose<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                Kompas Studio?
              </span>
            </h2>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Kompas Studio specializes in basement development and home remodeling, transforming underutilized spaces into beautifully crafted, highly functional living areas. From custom-designed basements to full house renovations, we approach every project with meticulous attention to detail and a commitment to personalized design—delivering results tailored to your lifestyle and vision.
            </p>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our team stays in constant communication with our customers until the job is done, ensuring your complete satisfaction with every project milestone.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-amber-600 flex-shrink-0 mt-1" size={24} />
                  <span className="text-slate-700 text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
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
