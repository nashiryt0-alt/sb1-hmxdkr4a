import { ArrowRight, Building2, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black z-10"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl animate-float delay-500"></div>
      </div>

      <div className="container-lg relative z-20 pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] text-white mb-8 tracking-tight animate-fadeInUp">
            We Build Social Media
            <br />
            <span className="text-gradient">That Sells.</span>
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-14 leading-relaxed max-w-3xl mx-auto animate-fadeInUp delay-100">
            Short-form content, visuals & strategy
            <br className="hidden sm:block" />
            for brands and creators who want attention — done properly.
          </p>

          <div className="flex flex-col items-center gap-6 animate-fadeInUp delay-200">
            <Link
              to="/book"
              className="group relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-500 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-2xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/60 hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center"
            >
              <span className="relative z-10">Book a Strategy Call</span>
              <ArrowRight className="w-5 h-5 ml-3 relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/brands"
                className="group relative overflow-hidden bg-white/5 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold text-base border border-white/20 hover:bg-white/10 hover:border-white/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
              >
                <Building2 className="w-5 h-5 mr-2" />
                <span>For Brands</span>
              </Link>

              <Link
                to="/creators"
                className="group relative overflow-hidden bg-white/5 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold text-base border border-white/20 hover:bg-white/10 hover:border-white/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
              >
                <User className="w-5 h-5 mr-2" />
                <span>For Creators</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-fadeInUp delay-300">
        <div className="flex flex-col items-center gap-2 text-gray-500">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
