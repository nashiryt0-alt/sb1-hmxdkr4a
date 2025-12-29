import React, { useState } from 'react';
import { Heart, TrendingUp, DollarSign, Zap, ArrowRight, Star } from 'lucide-react';
import ConsultationForm from './ConsultationForm';

const benefits = [
  {
    icon: Heart,
    title: 'Grow Your Fans',
    description: 'Build a loyal, engaged community that loves your content'
  },
  {
    icon: TrendingUp,
    title: 'Increase Engagement',
    description: 'Boost likes, comments, shares, and overall interaction'
  },
  {
    icon: DollarSign,
    title: 'Monetize Faster',
    description: 'Turn your passion into profit with strategic content'
  },
  {
    icon: Zap,
    title: 'Save Time',
    description: 'Focus on creating while we handle editing and graphics'
  }
];

const packages = [
  {
    name: 'Starter Creator',
    price: '$650/week',
    features: [
      'Graphics Starter',
      'Editing Starter',
      'Redesigns available',
      'Perfect for growing creators'
    ],
    popular: false
  },
  {
    name: 'Pro Creator',
    price: '$1,100/week',
    features: [
      'Graphics Professional',
      'Strategy Professional',
      'Editing Professional',
      'Redesigns available',
      'Ideal for established creators'
    ],
    popular: true
  },
  {
    name: 'Elite Creator',
    price: '$2,100/week',
    features: [
      'All Enterprise packages',
      'Recording included',
      'Redesigns available',
      'Full content production team',
      'For top-tier creators'
    ],
    popular: false
  }
];

const creatorStats = [
  { number: '10M+', label: 'Combined Reach' },
  { number: '500+', label: 'Creators Served' },
  { number: '95%', label: 'Growth Rate' },
  { number: '24/7', label: 'Support' }
];

export default function ForCreators() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
    <section id="for-creators" className="py-24 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Made For Creators
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Packages built specifically for content creators looking to grow their audience, increase engagement, and monetize their passion.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {creatorStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/20 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-gradient-to-br from-primary-600 to-primary-500 w-10 h-10 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-primary-500/30">
                <benefit.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-gray-300 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Creator Packages */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Creator Packages
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-gray-900/50 backdrop-blur-sm border rounded-2xl p-8 transition-all duration-300 ${
                  pkg.popular
                    ? 'border-primary-500 shadow-2xl shadow-primary-500/30 scale-105 hover:-translate-y-2'
                    : 'border-gray-800 hover:shadow-xl hover:shadow-primary-500/20 hover:-translate-y-1 hover:border-primary-500/30'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-2 rounded-full text-xs font-semibold flex items-center shadow-lg shadow-primary-500/40">
                      <Star className="w-4 h-4 mr-2" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-white mb-4">{pkg.name}</h4>
                  <div className="text-3xl font-bold text-white">
                    {pkg.price}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300 text-sm">
                      <div className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setIsFormOpen(true)}
                  className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/50 hover:scale-105'
                      : 'bg-gray-800 text-primary-400 hover:bg-gray-700 border border-gray-700 hover:border-primary-500/50 hover:scale-105'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Short-Form Video Highlight */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-12 mb-12 text-center shadow-2xl shadow-primary-500/30">
          <h3 className="text-3xl font-bold text-white mb-4">
            Short-Form Video Editing + Graphics Combos
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            The perfect combination for creators who want to dominate TikTok, Reels, and YouTube Shorts. Professional editing paired with eye-catching graphics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white rounded-xl px-6 py-4">
              <div className="text-xl font-bold text-black">Starting at $450/week</div>
              <div className="text-gray-700 text-sm">Editing + Graphics Combo</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Level Up Your Content?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful creators who trust NashWorks Digital to handle their content production.
          </p>
          <button
            onClick={() => setIsFormOpen(true)}
            className="group bg-gradient-to-r from-primary-600 to-primary-500 text-white px-10 py-4 rounded-lg font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/50 hover:scale-105 transition-all duration-300 inline-flex items-center"
          >
            Start Growing Your Audience Today
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {isFormOpen && <ConsultationForm onClose={() => setIsFormOpen(false)} />}
    </section>
    </>
  );
}