import { ArrowRight, Building2, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-gradient-to-b from-black via-gray-950/30 to-black">
      <div className="container-lg">
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
            Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white">
            Simple, Honest Pricing
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <div className="group relative bg-gradient-to-b from-gray-900/50 to-gray-950/30 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 lg:p-12 hover:border-primary-500/50 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                <Building2 className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                For Brands
              </h3>

              <p className="text-gray-400 mb-6">
                Monthly content systems
              </p>

              <div className="mb-6">
                <span className="text-4xl font-black text-white">$1,500</span>
                <span className="text-gray-500 ml-2">/month</span>
              </div>

              <p className="text-gray-500 text-sm">
                Starting from. Custom packages available.
              </p>
            </div>
          </div>

          <div className="group relative bg-gradient-to-b from-gray-900/50 to-gray-950/30 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 lg:p-12 hover:border-primary-500/50 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6 shadow-lg shadow-primary-500/20">
                <User className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                For Content Creators
              </h3>

              <p className="text-gray-400 mb-6">
                Creator content systems
              </p>

              <div className="mb-6">
                <span className="text-4xl font-black text-white">$800</span>
                <span className="text-gray-500 ml-2">/month</span>
              </div>

              <p className="text-gray-500 text-sm">
                Starting from. Built for serious creators only.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center max-w-2xl mx-auto">
          <p className="text-gray-400 text-lg mb-10">
            Exact pricing is discussed on the strategy call
            <br />
            after understanding your goals.
          </p>

          <Link
            to="/book"
            className="group relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-500 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-2xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/60 hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-300 inline-flex items-center"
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
