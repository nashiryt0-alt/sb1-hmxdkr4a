export default function USP() {
  return (
    <section className="py-24 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
      </div>

      <div className="container-lg relative">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-primary-400 tracking-widest uppercase mb-8">
            Why NashWorks
          </span>

          <div className="space-y-6 mb-12">
            <p className="text-2xl lg:text-3xl text-white font-semibold leading-relaxed">
              We don't sell ads.
            </p>
            <p className="text-2xl lg:text-3xl text-white font-semibold leading-relaxed">
              We don't chase trends blindly.
            </p>
            <p className="text-2xl lg:text-3xl text-white font-semibold leading-relaxed">
              We build content systems that compound over time.
            </p>
          </div>

          <div className="pt-8 border-t border-gray-800/50">
            <p className="text-lg text-gray-400 mb-2">
              If you want random posts — we're not for you.
            </p>
            <p className="text-lg text-gray-400">
              If you want consistency and clarity — <span className="text-white font-medium">we are.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
