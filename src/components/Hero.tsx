import { Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-red-700 via-red-600 to-red-800 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Trade Forex with Premier Markets
            </h1>
            <p className="text-lg sm:text-xl text-red-50 mb-8 max-w-xl">
              Access global markets with competitive spreads, fast execution,
              and award-winning support
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-red-600 px-8 py-4 rounded-full font-semibold hover:bg-red-50 transition-all transform hover:scale-105 shadow-lg">
                Start Trading
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-red-600 transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>
          </div>

          <div className="relative z-10">
            <div className="relative translate-y-16 ">
              <div>
                <img
                  src="/assets/hero.png"
                  alt="Trading Watchlist on Mobile"
                  className="w-full h-auto rounded-3xl  scale-105 lg:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-red-300 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;
