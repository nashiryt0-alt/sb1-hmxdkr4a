import React from 'react';
import { CheckCircle, ArrowRight, Clock, Shield, Award, Zap } from 'lucide-react';

const benefits = [
  { icon: CheckCircle, text: 'Free consultation & strategy session' },
  { icon: Zap, text: '7-day delivery guarantee' },
  { icon: Shield, text: '30-day money-back guarantee' },
  { icon: Award, text: 'Award-winning design team' },
  { icon: Clock, text: '24/7 ongoing support' },
  { icon: CheckCircle, text: 'Mobile-first responsive design' }
];

const features = [
  { title: 'Lightning Fast', description: 'Optimized for speed and performance', icon: '⚡' },
  { title: 'Risk-Free', description: '30-day money-back guarantee', icon: '🛡️' },
  { title: 'Proven Results', description: '500+ successful projects delivered', icon: '🏆' }
];

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#af2cb1] via-[#af2cb1] to-pink-600"></div>
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <span className="text-sm font-medium">Limited Time Offer</span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-10 text-pink-100 leading-relaxed">
              Join 500+ successful businesses who chose NashWorks for their digital transformation. 
              Get a website that converts visitors into customers and drives real growth.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center group">
                  <div className="bg-white/10 backdrop-blur-sm rounded-full p-2 mr-4 group-hover:bg-white/20 transition-colors">
                    <benefit.icon className="w-4 h-4 text-green-300" />
                  </div>
                  <span className="text-sm text-pink-100">{benefit.text}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="group bg-white text-[#af2cb1] px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                Start Your Project Today
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center">
                Schedule Free Consultation
              </button>
            </div>
            
            <div className="text-center sm:text-left">
              <p className="text-pink-200 text-sm mb-2">🔥 Save $1,000 on your first project</p>
              <p className="text-pink-300 text-xs">Offer expires in 7 days</p>
            </div>
          </div>
          
          <div className="relative">
            {/* Main Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Why Choose NashWorks?</h3>
              
              <div className="space-y-6 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start group">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mr-4 group-hover:bg-white/20 transition-colors">
                      <span className="text-2xl">{feature.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2">{feature.title}</h4>
                      <p className="text-sm text-pink-100">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Special Offer Box */}
              <div className="bg-gradient-to-r from-yellow-400/20 to-orange-400/20 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/30 text-center">
                <div className="text-yellow-300 text-sm font-medium mb-2">🎉 Limited Time Bonus</div>
                <div className="text-2xl font-bold text-white mb-2">Free SEO Audit</div>
                <div className="text-yellow-100 text-sm">Worth $500 - Included with every project</div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="flex items-center space-x-2 text-white">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">500+ Projects</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <div className="text-center text-white">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-xs text-pink-200">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}