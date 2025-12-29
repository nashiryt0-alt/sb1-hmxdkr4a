import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const menuItems = [
    { label: 'For Brands', path: '/brands' },
    { label: 'For Creators', path: '/creators' },
    { label: 'Bundles', path: '/bundles' },
    { label: 'Our Approach', path: '/work' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-gray-800/50'
          : 'bg-transparent'
      }`}>
        <div className="container-lg">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center">
              <img
                src="/untitled_design_(10).png"
                alt="NashWorks"
                className="h-20 w-auto"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/book"
                className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                Book a Strategy Call
                <ArrowRight className="w-4 h-4" />
              </Link>
            </nav>

            <button
              className="lg:hidden p-2 text-white hover:bg-white/5 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-black border-l border-gray-800/50 transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full pt-20 pb-8 px-6">
            <nav className="flex flex-col gap-2">
              <Link
                to="/book"
                className="group bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-200 flex items-center justify-between mb-4"
              >
                Book a Strategy Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-gray-300 hover:text-white hover:bg-white/5 transition-all font-medium py-4 px-4 rounded-lg text-lg"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-gray-800/50">
              <p className="text-gray-500 text-sm">
                Social Media Production & Strategy
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
