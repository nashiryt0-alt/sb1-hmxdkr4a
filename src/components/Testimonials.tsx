import React from 'react';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    company: 'TechFlow SaaS',
    role: 'CEO & Founder',
    content: 'NashWorks completely transformed our digital presence. The new platform increased our conversion rate by 300% and our user engagement has never been higher. Their attention to detail and strategic approach is unmatched.',
    rating: 5,
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    metric: '300% Conversion Increase'
  },
  {
    name: 'Marcus Rodriguez',
    company: 'FoodieHub',
    role: 'Co-Founder',
    content: 'The team delivered beyond our expectations. Our food delivery platform now handles thousands of orders seamlessly. Revenue grew 250% in the first quarter after launch. Absolutely phenomenal work.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    metric: '250% Revenue Growth'
  },
  {
    name: 'Dr. Emily Watson',
    company: 'WellnessPro',
    role: 'Medical Director',
    content: 'The patient management system has revolutionized our practice. Appointment bookings increased 400% and patient satisfaction scores are at an all-time high. The telemedicine integration is flawless.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    metric: '400% Booking Increase'
  },
  {
    name: 'James Thompson',
    company: 'LuxuryHomes',
    role: 'Sales Director',
    content: 'The virtual reality tours and premium design aesthetic have been game-changers. Property inquiries increased 150% and our closing rate improved significantly. Clients are consistently impressed.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
    metric: '150% More Inquiries'
  },
  {
    name: 'Lisa Park',
    company: 'EcoMarket',
    role: 'Founder',
    content: 'From concept to launch, NashWorks exceeded every expectation. Our sustainable marketplace now generates over $2M annually. The carbon tracking feature resonates perfectly with our eco-conscious customers.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    metric: '$2M+ Annual Revenue'
  },
  {
    name: 'David Kim',
    company: 'EduTech Pro',
    role: 'Head of Product',
    content: 'The AI-powered learning platform has transformed online education for our students. Engagement rates increased 400% and completion rates doubled. The user experience is absolutely exceptional.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150',
    metric: '400% Engagement Boost'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-bl from-pink-100/40 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-pink-100/40 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-pink-50 border border-pink-100 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-purple-400">Client Success</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Trusted by Industry
            <span className="bg-gradient-to-r from-purple-300 to-pink-600 bg-clip-text text-transparent"> Leaders</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what business leaders say about 
            their transformative experience working with NashWorks.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 hover:border-pink-200 hover:shadow-xl hover:shadow-purple-300/10 transition-all duration-500 transform hover:-translate-y-2 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-pink-100 group-hover:text-pink-200 transition-colors" />
              
              {/* Rating */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>
              
              {/* Metric */}
              <div className="bg-gradient-to-r from-pink-50 to-pink-50 rounded-2xl p-4 mb-6">
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-300 mb-1">{testimonial.metric}</div>
                  <div className="text-xs text-gray-600">Key Result</div>
                </div>
              </div>
              
              {/* Author */}
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-pink-100"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-purple-300 font-medium text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-sm">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-300 to-purple-400 rounded-3xl p-8 text-white max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="ml-3 text-2xl font-bold">5.0</span>
            </div>
            <p className="text-pink-100 mb-6">Average rating from 500+ satisfied clients</p>
            <button className="bg-white text-purple-300 px-8 py-4 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Join Our Success Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}