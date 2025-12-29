import { useState, useEffect } from 'react';
import { Calendar, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StickyConsultation() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500 && !isDismissed) {
        setIsVisible(true);
      } else if (window.scrollY <= 500) {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-500">
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl shadow-2xl shadow-primary-500/40 p-4 pr-12">
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 text-white/60 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <Link
          to="/book"
          className="flex items-center gap-3 text-white font-semibold text-sm hover:scale-105 transition-transform duration-300"
        >
          <Calendar className="w-5 h-5" />
          <span>Book a Strategy Call</span>
        </Link>
      </div>
    </div>
  );
}
