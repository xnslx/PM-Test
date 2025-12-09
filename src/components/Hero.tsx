import { Play } from 'lucide-react';

import { lazy, Suspense } from 'react';

const HeroImage = lazy(() => import('../components/Images/HeroImage'));

const Hero = () => {
  return (
    <section className="relative bg-gradient-hero text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-brand-primary-light rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className="z-10">
            <h1 className="font-display text-display-md lg:text-display-lg mb-6">
              Trade Forex with Premier Markets
            </h1>
            <p className="font-sans text-tagline-lg text-brand-primary-lighter mb-8 max-w-xl">
              Access global markets with competitive spreads, fast execution,
              and award-winning support
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-brand-primary px-8 py-4 rounded-full font-button hover:bg-surface-light transition-all transform hover:scale-105 shadow-button hover:shadow-button-hover">
                Start Trading
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-button hover:bg-white hover:text-brand-primary transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative z-10">
            <div className="relative translate-y-16">
              <div className="shadow-card-hover rounded-3xl overflow-hidden">
                <Suspense fallback={null}>
                  <HeroImage />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
