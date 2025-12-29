import { ArrowRight, Layers, Sparkles, TrendingUp, Target, Video, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Creators() {
  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main>
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
                For Creators
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Grow Without
                <br />
                <span className="text-gradient">The Burnout</span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-400 mb-10">
                We help content creators stay consistent, improve production quality, and scale sustainably.
              </p>
              <Link
                to="/book"
                className="group inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/30 hover:scale-105 transition-all duration-300"
              >
                Book a Strategy Call
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-gray-800/50">
          <div className="container-lg">
            <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-16">
              What You Get
            </h2>

            <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Content Strategy</h3>
                <p className="text-gray-400">
                  A roadmap for your content that keeps you focused and growing in the right direction.
                </p>
              </div>

              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Video Production</h3>
                <p className="text-gray-400">
                  Professional recording and production support so your content stands out.
                </p>
              </div>

              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Editing & Graphics</h3>
                <p className="text-gray-400">
                  We handle the editing so you can focus on creating and connecting with your audience.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-gray-800/50">
          <div className="container-lg">
            <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-16">
              Built for Creators Who Want
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-5">
                  <Layers className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Consistent Content</h3>
                <p className="text-gray-500">Stop the start-stop cycle. Stay visible.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-5">
                  <Sparkles className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Better Quality</h3>
                <p className="text-gray-500">Level up your production value.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-5">
                  <TrendingUp className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Sustainable Growth</h3>
                <p className="text-gray-500">Grow without burning out.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-gray-800/50">
          <div className="container-lg">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Pricing
              </h2>
              <p className="text-gray-400 mb-8">
                Creator content systems
              </p>

              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-10 mb-8">
                <p className="text-gray-400 mb-2">Starting from</p>
                <p className="text-5xl font-black text-white mb-2">$800<span className="text-xl font-normal text-gray-500">/month</span></p>
                <p className="text-gray-500">Built for serious creators only</p>
              </div>

              <Link
                to="/book"
                className="group inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/30 hover:scale-105 transition-all duration-300"
              >
                Book a Strategy Call
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
