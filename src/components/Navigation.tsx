import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-48">
          <div className="flex items-center">
            <img
              src="https://img1.wsimg.com/isteam/ip/69c57997-dbaa-4f45-924f-b77b3b9b5163/blob.png"
              alt="Logo"
              className="h-40 w-auto"
            />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-slate-700 hover:text-amber-600 transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-slate-700 hover:text-amber-600 transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-slate-700 hover:text-amber-600 transition-colors font-medium">
              Gallery
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all">
              Contact
            </button>
          </div>

          <button
            className="md:hidden text-slate-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-slate-700 hover:text-amber-600 py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left text-slate-700 hover:text-amber-600 py-2">
              Services
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-slate-700 hover:text-amber-600 py-2">
              Gallery
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold w-full">
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
