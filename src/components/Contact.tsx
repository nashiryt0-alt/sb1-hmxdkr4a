import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, Calendar, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    project: '',
    budget: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-pink-100/30 to-transparent rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-pink-50 border border-pink-100 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-purple-400">Get Started</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Let's Build Something
            <span className="bg-gradient-to-r from-purple-300 to-pink-600 bg-clip-text text-transparent"> Amazing Together</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your business with a stunning digital experience? 
            Get in touch for a free consultation and custom proposal.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Get Your Free Quote</h3>
            
            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-green-800 mb-2">Thank You!</h4>
                <p className="text-green-600 leading-relaxed">
                  We've received your message and will get back to you within 24 hours with a custom quote 
                  and strategy session.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      placeholder="(123) 456-7890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      placeholder="Your Company"
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Project Type *
                    </label>
                    <select
                      name="project"
                      required
                      value={formData.project}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    >
                      <option value="">Select Project Type</option>
                      <option value="new-website">New Website</option>
                      <option value="redesign">Website Redesign</option>
                      <option value="ecommerce">E-commerce Store</option>
                      <option value="mobile-app">Mobile App</option>
                      <option value="seo">SEO Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    >
                      <option value="">Select Budget</option>
                      <option value="under-5k">Under $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="over-50k">Over $50,000</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm resize-none"
                    placeholder="Tell us about your project goals, timeline, and any specific requirements..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-300 to-purple-400 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl hover:shadow-purple-300/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center group"
                >
                  Get My Free Quote
                  <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="bg-pink-100 rounded-2xl p-4 mr-6 group-hover:bg-pink-200 transition-colors">
                    <Phone className="w-6 h-6 text-purple-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Call Us</h4>
                    <p className="text-gray-600 font-medium">(123) 456-7890</p>
                    <p className="text-sm text-gray-500">Mon-Fri 9AM-6PM EST</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-pink-100 rounded-2xl p-4 mr-6 group-hover:bg-pink-200 transition-colors">
                    <Mail className="w-6 h-6 text-purple-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Email Us</h4>
                    <p className="text-gray-600 font-medium">hello@nashworks.com</p>
                    <p className="text-sm text-gray-500">We respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-pink-100 rounded-2xl p-4 mr-6 group-hover:bg-pink-200 transition-colors">
                    <MapPin className="w-6 h-6 text-purple-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Visit Us</h4>
                    <p className="text-gray-600">123 Business Ave<br />Suite 100<br />Nashville, TN 37203</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-300 to-purple-400 rounded-3xl p-8 text-white">
                <div className="flex items-center mb-4">
                  <Calendar className="w-6 h-6 mr-3" />
                  <h4 className="text-xl font-bold">Free Strategy Session</h4>
                </div>
                <p className="text-pink-100 mb-6 leading-relaxed">
                  Get a comprehensive analysis of your current digital presence and a custom 
                  roadmap for growth - absolutely free.
                </p>
                <button className="bg-white text-purple-300 px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 w-full">
                  Schedule Free Session
                </button>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50">
                <div className="flex items-center mb-4">
                  <MessageSquare className="w-6 h-6 mr-3 text-purple-300" />
                  <h4 className="text-xl font-bold text-gray-900">Live Chat Support</h4>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Have questions? Our team is available for live chat support during business hours.
                </p>
                <button className="bg-gradient-to-r from-purple-300 to-purple-400 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 w-full">
                  Start Live Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}