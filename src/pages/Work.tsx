import { ArrowRight, Target, Eye, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

const pillars = [
  {
    icon: Target,
    title: 'Content formats that fit',
    description: 'Every piece is built around your goals, audience, and platform — not trends.'
  },
  {
    icon: Eye,
    title: 'Visual direction & filming approach',
    description: 'A distinct look that feels true to you, not borrowed from someone else.'
  },
  {
    icon: Calendar,
    title: 'Consistent rollout, not trend-chasing',
    description: 'Sustainable content systems designed for long-term growth.'
  }
];

export default function Work() {
  const heroAnimation = useInView();
  const bodyAnimation = useInView(0.2);
  const pillarsAnimation = useInView(0.1);
  const ctaAnimation = useInView(0.2);

  return (
    <div className="min-h-screen bg-black">
      <Header />

      <main>
        <section className="pt-32 pb-20 lg:pt-44 lg:pb-32">
          <div className="container-lg">
            <div
              ref={heroAnimation.ref}
              className={`max-w-4xl transition-all duration-1000 ${
                heroAnimation.isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-6">
                Our Creative Direction
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-8 leading-[1.1]">
                How We Build Content
                <br />
                <span className="text-gray-500">That Works</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-400 font-light max-w-2xl">
                Custom strategy. Intentional execution. No templates.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32">
          <div className="container-lg">
            <div
              ref={bodyAnimation.ref}
              className={`max-w-3xl transition-all duration-1000 delay-200 ${
                bodyAnimation.isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="border-l-2 border-primary-500/30 pl-8 lg:pl-12">
                <p className="text-lg lg:text-xl text-gray-300 leading-relaxed mb-8">
                  Every brand and creator we work with is different. Different goals, different audiences, different platforms. That's why we don't show generic examples or reuse templates from past projects.
                </p>
                <p className="text-lg lg:text-xl text-gray-400 leading-relaxed">
                  The real value is in the conversation. On a strategy call, we walk through the content formats, hooks, filming approach, and rollout plan — all tailored specifically to your goals. That's where the work starts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32">
          <div className="container-lg">
            <div
              ref={pillarsAnimation.ref}
              className="grid md:grid-cols-3 gap-8 lg:gap-12"
            >
              {pillars.map((pillar, index) => (
                <div
                  key={index}
                  className={`group transition-all duration-700 ${
                    pillarsAnimation.isInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="p-8 rounded-2xl bg-gray-900/30 border border-gray-800/50 hover:border-gray-700/50 hover:bg-gray-900/50 transition-all duration-300 h-full">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors">
                      <pillar.icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32 border-t border-gray-800/50">
          <div className="container-lg">
            <div
              ref={ctaAnimation.ref}
              className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${
                ctaAnimation.isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
                See How This Applies to You
              </h2>
              <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                We'll show you exactly how our approach translates to your brand, your audience, and your goals.
              </p>
              <Link
                to="/book"
                className="group inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/30 hover:scale-105 transition-all duration-300"
              >
                Book a Strategy Call
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-sm text-gray-500 mt-6">
                No pitch. Just a conversation about what's possible.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
