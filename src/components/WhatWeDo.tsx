import { Target, Video, Palette } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'Content Strategy',
    description: 'We plan content that has a purpose — not just posts.'
  },
  {
    icon: Video,
    title: 'Video & Visual Production',
    description: 'Short-form content designed to stop the scroll.'
  },
  {
    icon: Palette,
    title: 'Editing & Graphics',
    description: 'Clean, consistent visuals that build authority.'
  }
];

export default function WhatWeDo() {
  return (
    <section className="py-24 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      </div>

      <div className="container-lg relative">
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
            What We Actually Do
          </span>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white">
            Three things. Done right.
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-b from-gray-900/50 to-gray-950/30 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-10 lg:p-12 hover:border-primary-500/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-primary-500/20">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-primary-300 transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary-500 to-primary-400 group-hover:w-full transition-all duration-500 rounded-b-2xl"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
