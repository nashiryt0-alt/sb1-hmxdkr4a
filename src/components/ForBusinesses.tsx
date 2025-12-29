import React, { useState } from 'react';
import { TrendingUp, Target, Users, BarChart3, ArrowRight, CheckCircle } from 'lucide-react';
import ConsultationForm from './ConsultationForm';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Increase Sales',
    description: 'Convert more visitors into paying customers with high-converting content'
  },
  {
    icon: Target,
    title: 'Build Brand Recognition',
    description: 'Stand out in your market with consistent, professional branding'
  },
  {
    icon: Users,
    title: 'Grow Your Audience',
    description: 'Reach and engage more potential customers across all platforms'
  },
  {
    icon: BarChart3,
    title: 'Improve Conversions',
    description: 'Optimize every touchpoint for maximum impact and ROI'
  }
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'Tech Startup CEO',
    quote: 'NashWorks Digital transformed our social presence. We saw a 300% increase in qualified leads within 2 months.',
    result: '300% lead increase'
  },
  {
    name: 'Michael Chen',
    company: 'E-commerce Brand Owner',
    quote: 'The unlimited redesigns feature is a game-changer. We perfected our brand identity without breaking the bank.',
    result: '5x ROI'
  },
  {
    name: 'Emily Rodriguez',
    company: 'Marketing Director',
    quote: 'Finally, an agency that understands conversion. Our sales doubled in the first quarter working together.',
    result: '2x sales growth'
  }
];

export default function ForBusinesses() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
    <section id="for-businesses" className="py-24 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built For Businesses
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Tailored packages designed to increase sales, build brand recognition, and improve conversions.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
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

        {/* Success Stories */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Success Stories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/20 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="text-3xl font-bold text-white mb-2">
                    {testimonial.result}
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="border-t border-gray-800 pt-4">
                  <p className="text-white font-bold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-12 text-center shadow-2xl shadow-primary-500/30">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Grow Your Business?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Book a free business growth session and discover how we can help you achieve your goals.
          </p>
          <button
            onClick={() => setIsFormOpen(true)}
            className="group bg-white text-primary-600 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 inline-flex items-center shadow-xl"
          >
            Book Your Free Business Growth Session
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {isFormOpen && <ConsultationForm onClose={() => setIsFormOpen(false)} />}
    </section>
    </>
  );
}
