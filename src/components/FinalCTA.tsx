import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="py-32 lg:py-40 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/30 via-transparent to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-lg relative">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-8 leading-tight">
            Ready to Take Your Social Media{' '}
            <span className="text-gradient">Seriously?</span>
          </h2>

          <p className="text-xl lg:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Book a strategy call and we'll map out exactly what makes sense for you.
          </p>

          <Link
            to="/book"
            className="group relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-500 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-2xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/60 hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-300 inline-flex items-center animate-pulse-glow"
          >
            <span className="relative z-10">Book a Strategy Call</span>
            <ArrowRight className="w-5 h-5 ml-3 relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </div>
      </div>
    </section>
  );
}
