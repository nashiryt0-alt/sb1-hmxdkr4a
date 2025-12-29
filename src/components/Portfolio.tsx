import React from 'react';
import { ExternalLink, ArrowRight, TrendingUp } from 'lucide-react';

const projects = [
  {
    title: 'TechFlow SaaS',
    category: 'SaaS Platform',
    description: 'Modern B2B platform with advanced analytics and user management',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    results: '+300% Conversions',
    color: 'from-blue-500 to-purple-300'
  },
  {
    title: 'FoodieHub',
    category: 'Food Delivery',
    description: 'Complete food delivery ecosystem with real-time tracking',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    results: '50K+ Orders',
    color: 'from-orange-500 to-red-600'
  },
  {
    title: 'WellnessPro',
    category: 'Healthcare',
    description: 'Patient management system with telemedicine capabilities',
    image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800',
    results: '+200% Bookings',
    color: 'from-green-500 to-teal-600'
  },
  {
    title: 'LuxuryHomes',
    category: 'Real Estate',
    description: 'Premium property showcase with virtual reality tours',
    image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
    results: '+150% Leads',
    color: 'from-purple-300 to-pink-600'
  },
  {
    title: 'EcoMarket',
    category: 'E-commerce',
    description: 'Sustainable marketplace with carbon footprint tracking',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    results: '$2M+ Revenue',
    color: 'from-emerald-500 to-green-600'
  },
  {
    title: 'EduTech Pro',
    category: 'Education',
    description: 'Interactive learning platform with AI-powered assessments',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
    results: '+400% Engagement',
    color: 'from-indigo-500 to-purple-300'
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-pink-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-pink-50 border border-pink-100 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-purple-400">Our Work</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Projects That Drive
            <span className="bg-gradient-to-r from-purple-300 to-pink-600 bg-clip-text text-transparent"> Real Results</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how we've helped businesses transform their digital presence and achieve 
            remarkable growth through innovative design and development.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-pink-200 hover:shadow-2xl hover:shadow-purple-300/10 transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-t-3xl">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-full font-medium flex items-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span>View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white`}>
                    {project.category}
                  </span>
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-bold">{project.results}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                
                <button className="group/btn flex items-center text-purple-300 hover:text-purple-400 font-medium transition-colors">
                  Case Study
                  <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button className="group bg-gradient-to-r from-purple-300 to-purple-400 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl hover:shadow-purple-300/25 transition-all duration-300 transform hover:scale-105 flex items-center mx-auto">
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}