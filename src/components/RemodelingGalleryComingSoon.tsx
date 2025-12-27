import { ArrowLeft, Home } from 'lucide-react';

interface RemodelingGalleryComingSoonProps {
  onBack: () => void;
}

export default function RemodelingGalleryComingSoon({ onBack }: RemodelingGalleryComingSoonProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <button
          onClick={onBack}
          className="absolute top-8 left-8 text-white hover:text-amber-400 transition-colors flex items-center gap-2 font-semibold"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
            <Home className="text-white" size={48} />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Home Remodeling Gallery
        </h1>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20 shadow-2xl">
          <p className="text-3xl md:text-4xl font-bold text-amber-400 mb-4">
            Coming Soon...
          </p>
          <p className="text-xl text-slate-200 leading-relaxed">
            We're assembling a beautiful showcase of our home remodeling work. Stay tuned to explore kitchen renovations, bathroom makeovers, and complete home transformations.
          </p>
        </div>
      </div>
    </div>
  );
}
