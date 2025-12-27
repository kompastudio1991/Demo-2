import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah',
      content: 'Kompas Studio transformed our outdated kitchen into a modern masterpiece. Their attention to detail and constant communication made the entire process smooth and stress-free. Highly recommend!',
      rating: 5
    },
    {
      name: 'Michael',
      content: 'We hired Kompas Studio to remodel our washroom, and the results exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Emily',
      content: 'From the initial consultation to the final walkthrough, Kompas Studio was professional, transparent, and dedicated to bringing our dream home to life. We could not be happier with the results!',
      rating: 5
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-slate-200"
            >
              <Quote className="text-amber-600 mb-4" size={40} />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#D97706" className="text-amber-600" />
                ))}
              </div>

              <p className="text-slate-700 mb-6 leading-relaxed">
                {testimonial.content}
              </p>

              <div className="font-bold text-slate-900">{testimonial.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
