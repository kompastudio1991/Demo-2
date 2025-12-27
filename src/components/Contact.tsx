import { Mail, Phone } from 'lucide-react';

export default function Contact() {

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Get in touch with us today
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <p className="text-slate-600 mb-8 leading-relaxed">
            Our team is ready to help. We'll get back to you within 24 hours.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-white" size={20} />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-1">Phone</div>
                <a href="tel:5874290083" className="text-amber-600 hover:text-amber-700 font-medium">(587) 429-0083</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-white" size={20} />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-1">Email</div>
                <a href="mailto:kompasstudio.yyc@gmail.com" className="text-amber-600 hover:text-amber-700 font-medium">kompasstudio.yyc@gmail.com</a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
