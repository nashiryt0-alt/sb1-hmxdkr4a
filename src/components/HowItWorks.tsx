import { Compass, Camera, Repeat } from 'lucide-react';

const steps = [
  {
    icon: Compass,
    number: '1',
    title: 'Direction',
    description: 'We align on goals, audience, and content style.'
  },
  {
    icon: Camera,
    number: '2',
    title: 'Production',
    description: 'We record and create a month of content efficiently.'
  },
  {
    icon: Repeat,
    number: '3',
    title: 'Consistency',
    description: 'Content rolls out weekly so momentum builds.'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      </div>

      <div className="container-lg relative">
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-4">
            Our Process
          </span>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-white">
            How It Works
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 max-w-4xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group text-center">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary-500/30 to-transparent"></div>
                )}

                <div className="relative inline-flex mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-700/50 flex items-center justify-center group-hover:border-primary-500/50 transition-all duration-500">
                    <Icon className="w-10 h-10 text-primary-400" />
                  </div>
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
