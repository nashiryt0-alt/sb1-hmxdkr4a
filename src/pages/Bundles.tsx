import { ChevronDown, ArrowRight, Zap, Play, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import BundleCard from '../components/bundles/BundleCard';
import CartDrawer from '../components/bundles/CartDrawer';
import StickyCart from '../components/bundles/StickyCart';

const bundles = [
  {
    id: 'viral-hooks-vault',
    emoji: '🔥',
    title: 'Viral Hooks Vault',
    price: 19,
    description: '300+ proven hooks categorised by format so you never start a video blank.',
    includes: [
      'Education hooks',
      'Story hooks',
      'Conversion hooks',
      'Creator & brand hooks'
    ]
  },
  {
    id: 'content-ideas-vault',
    emoji: '🎯',
    title: 'Content Ideas Vault',
    price: 29,
    description: "300 short-form content ideas that don't feel forced or cringe.",
    includes: [
      'Talking-head ideas',
      'Opinion formats',
      'Authority posts',
      'Daily posting ideas'
    ]
  },
  {
    id: 'short-form-script-pack',
    emoji: '🎥',
    title: 'Short-Form Script Pack',
    price: 29,
    description: 'Plug-and-play scripts designed to hold attention and increase watch time.',
    includes: [
      'Education scripts',
      'Personal brand scripts',
      'CTA frameworks'
    ]
  },
  {
    id: 'posting-system-blueprint',
    emoji: '🧠',
    title: 'Posting System Blueprint',
    price: 39,
    description: 'A simple system to post consistently without burnout.',
    includes: [
      'Weekly filming plan',
      'Posting schedule',
      'Repurposing workflow'
    ]
  }
];

const ultimateBundle = {
  id: 'ultimate-creator-bundle',
  emoji: '⚡',
  title: 'Ultimate Creator Bundle',
  price: 79,
  description: 'Everything you need to build short-form content that works — in one pack.',
  includes: [
    'Viral Hooks Vault',
    'Content Ideas Vault',
    'Script Pack',
    'Posting System Blueprint'
  ]
};

const freeBundle = {
  id: 'viral-hooks-starter',
  emoji: '🔓',
  title: 'Viral Hooks Starter Pack',
  price: 0,
  description: '100 proven hooks to instantly improve your Reels, TikToks & Shorts.',
  includes: [
    'Scroll-stopping openers',
    'Education hooks',
    'Opinion & authority hooks'
  ]
};

export default function Bundles() {
  const scrollToStore = () => {
    document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-black" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 container-lg text-center px-4 py-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-8 animate-fadeInDown">
            <Zap className="w-4 h-4" />
            High-performance short-form tools
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-[0.9] tracking-tight animate-fadeInUp">
            Creator Bundles
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              That Actually Work
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 animate-fadeInUp delay-200">
            Free and paid short-form tools to help you grow faster — without guessing.
          </p>

          <button
            onClick={scrollToStore}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-lg font-bold hover:from-purple-500 hover:to-pink-500 transition-all hover:shadow-2xl hover:shadow-purple-500/30 active:scale-95 animate-fadeInUp delay-300"
          >
            Explore Bundles
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-8 mt-16 text-zinc-500 animate-fadeInUp delay-400">
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5 text-purple-400" />
              <span>Built for Reels, TikTok & Shorts</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              <span>Creators & Brands</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <span>Tools we actually use</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-zinc-600" />
        </div>
      </section>

      <section id="store" className="py-20 sm:py-28">
        <div className="container-lg px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Start Free
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Grab our free starter pack and see the difference for yourself.
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <BundleCard
              {...freeBundle}
              isFree
              delay={100}
            />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="container-lg px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Level Up Your Content
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Premium tools for creators who are serious about growth.
            </p>
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <BundleCard
              {...ultimateBundle}
              isBestValue
              delay={100}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {bundles.map((bundle, index) => (
              <BundleCard
                key={bundle.id}
                {...bundle}
                delay={(index + 1) * 100}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-lg px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-800/50 p-8 sm:p-12 md:p-16">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                Want this done for you?
              </h2>
              <p className="text-lg text-zinc-400 mb-8">
                We build full short-form content systems for brands and creators.
              </p>
              <Link
                to="/book"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zinc-100 transition-all hover:shadow-xl active:scale-95"
              >
                Book a Strategy Call
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-zinc-900">
        <div className="container-lg px-4 text-center">
          <p className="text-zinc-600 text-sm">
            NashWorks Bundles. High-performance short-form tools we actually use.
          </p>
        </div>
      </footer>

      <CartDrawer />
      <StickyCart />
    </div>
  );
}
