import { ArrowRight, Eye, Award, ShoppingCart, Target, Video, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Brands() {
  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main>
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
                For Brands
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Content That Builds
                <br />
                <span className="text-gradient">Brand Authority</span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-400 mb-10">
                We help businesses create social media content systems that drive visibility, trust, and sales.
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
                  A clear plan for what to post, when to post, and why it matters for your business goals.
                </p>
              </div>

              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Video Production</h3>
                <p className="text-gray-400">
                  Short-form content designed to stop the scroll and communicate your brand's value.
                </p>
              </div>

              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Graphics & Editing</h3>
                <p className="text-gray-400">
                  Clean, consistent visuals that build recognition and trust over time.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-gray-800/50">
          <div className="container-lg">
            <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-16">
              Built for Businesses That Want
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-5">
                  <Eye className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">More Visibility</h3>
                <p className="text-gray-500">Get seen by the right audience consistently.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-5">
                  <Award className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Stronger Presence</h3>
                <p className="text-gray-500">Build authority and trust in your market.</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto mb-5">
                  <ShoppingCart className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Content That Sells</h3>
                <p className="text-gray-500">Drive engagement that supports revenue.</p>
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
                Monthly content systems for brands
              </p>

              <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-10 mb-8">
                <p className="text-gray-400 mb-2">Starting from</p>
                <p className="text-5xl font-black text-white mb-2">$1,500<span className="text-xl font-normal text-gray-500">/month</span></p>
                <p className="text-gray-500">Custom packages available based on your needs</p>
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
