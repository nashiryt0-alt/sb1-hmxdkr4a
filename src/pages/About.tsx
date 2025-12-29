import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main>
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto">
              <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
                About
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
                We Build Content Systems
                <br />
                <span className="text-gradient">That Compound</span>
              </h1>

              <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                <p>
                  NashWorks was founded with a simple belief: social media should work for you, not the other way around.
                </p>

                <p>
                  We saw too many brands posting randomly, chasing trends that didn't fit, and burning out on the content treadmill. Creators stuck in endless editing cycles, sacrificing quality for quantity.
                </p>

                <p>
                  So we built something different.
                </p>

                <p className="text-white font-medium">
                  We create content systems. Monthly packages that deliver consistent, quality content without the chaos. Strategy that has a purpose. Production that actually moves the needle.
                </p>

                <p>
                  No random posts. No trend-chasing for the sake of it. No burning out trying to do it all yourself.
                </p>

                <p>
                  Just clear direction, professional execution, and content that compounds over time.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-gray-800/50">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12">
                Our Approach
              </h2>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary-400">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Clarity First</h3>
                    <p className="text-gray-400">
                      We start by understanding your goals, audience, and what success looks like for you. No generic templates.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary-400">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Systems Over Sprints</h3>
                    <p className="text-gray-400">
                      We build repeatable processes that deliver consistent quality month after month.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary-400">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Quality That Compounds</h3>
                    <p className="text-gray-400">
                      Every piece of content builds on the last. Authority grows. Trust builds. Results follow.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 border-t border-gray-800/50">
          <div className="container-lg">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Ready to Work Together?
              </h2>
              <p className="text-gray-400 mb-8">
                Let's talk about what you're trying to achieve.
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
      </main>

      <Footer />
    </div>
  );
}
