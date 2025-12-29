import { Image, Video, Target, Camera, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Video,
    title: 'Videography',
    description: 'Professional video production that captures attention and tells your story.'
  },
  {
    icon: Camera,
    title: 'Photography',
    description: 'High-quality imagery that elevates your brand across all platforms.'
  },
  {
    icon: Image,
    title: 'Editing & Motion',
    description: 'Polished editing with dynamic motion graphics that stop the scroll.'
  },
  {
    icon: Target,
    title: 'Graphics & Design',
    description: 'Conversion-focused visuals designed for maximum impact.'
  },
  {
    icon: TrendingUp,
    title: 'Strategy & Audits',
    description: 'Data-driven strategies and comprehensive audits to optimize your presence.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gradient-to-b from-black via-gray-950/30 to-black">
      <div className="container-lg">
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
            Full Suite of Services
          </span>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-6">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From strategy to execution, we handle your entire social presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-b from-gray-900/50 to-gray-950/30 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 lg:p-10 hover:border-primary-500/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-primary-500/20">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-r from-primary-600/20 to-primary-500/20 border border-primary-500/30 rounded-xl px-8 py-5">
            <p className="text-primary-300 font-semibold text-lg">Redesigns included with every package</p>
          </div>
        </div>
      </div>
    </section>
  );
}
