import { useState } from 'react';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import TrustBadges from './components/TrustBadges';
import Services from './components/Services';
import BasementGalleryComingSoon from './components/BasementGalleryComingSoon';
import RemodelingGalleryComingSoon from './components/RemodelingGalleryComingSoon';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'basement-gallery' | 'remodeling-gallery'>('home');

  if (currentPage === 'basement-gallery') {
    return <BasementGalleryComingSoon onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'remodeling-gallery') {
    return <RemodelingGalleryComingSoon onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <TrustBadges />
      <Services onNavigateToGallery={(serviceType) => setCurrentPage(serviceType)} />
      <Gallery />
      <Testimonials />
      <Contact />

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-slate-400">
            <p>Copyright &copy; 2024 Kompas Studio - All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
