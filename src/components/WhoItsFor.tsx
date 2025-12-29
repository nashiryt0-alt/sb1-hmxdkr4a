import { Building2, User, Eye, Award, ShoppingCart, Layers, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WhoItsFor() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-black via-gray-950/30 to-black overflow-hidden">
      <div className="container-lg">
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
            Who We Work With
          </span>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white">
            We work with two types of clients.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="group relative bg-gradient-to-b from-gray-900/50 to-gray-950/30 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 lg:p-12 hover:border-primary-500/50 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20">
                <Building2 className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-3xl font-bold text-white mb-6">
                Brands
              </h3>

              <p className="text-gray-400 text-lg mb-8">
                Businesses that want:
              </p>

              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="text-lg">More visibility</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="text-lg">Stronger brand presence</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <ShoppingCart className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="text-lg">Content that supports sales</span>
                </li>
              </ul>

              <Link
                to="/brands"
                className="group/btn inline-flex items-center text-primary-400 font-semibold hover:text-primary-300 transition-colors"
              >
                See Brand Services
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="group relative bg-gradient-to-b from-gray-900/50 to-gray-950/30 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 lg:p-12 hover:border-primary-500/50 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-8 shadow-lg shadow-primary-500/20">
                <User className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-3xl font-bold text-white mb-6">
                Content Creators
              </h3>

              <p className="text-gray-400 text-lg mb-8">
                Creators who want:
              </p>

              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <Layers className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="text-lg">Consistent content</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="text-lg">Better production quality</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="text-lg">Growth without burnout</span>
                </li>
              </ul>

              <Link
                to="/creators"
                className="group/btn inline-flex items-center text-primary-400 font-semibold hover:text-primary-300 transition-colors"
              >
                See Creator Services
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
