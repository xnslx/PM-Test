import React from 'react';

const FinalCTA = () => {
  const steps = [
    {
      title: 'Register',
      number: '1',
    },
    {
      title: 'Fund',
      number: '2',
    },
    {
      title: 'Start Trading',
      number: '3',
    },
  ];

  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Card */}
        <div className="relative w-full max-w-[1200px] mx-auto h-[371px] rounded-[32px] overflow-hidden bg-gradient-to-r from-[#BE050D] to-[#580000]">
          {/* Background image - phone with coins */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-90">
            <img
              src="./assets/CTA.png"
              alt="Trading visualization"
              className="w-full h-full object-cover mix-blend-overlay"
            />
            {/* Overlay for better text contrast */}
            {/* <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#BE050D]/50 to-[#BE050D]"></div> */}
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-12 lg:px-16">
            {/* Steps */}
            <div className="flex items-center gap-6 md:gap-8 mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-2 border-white/80 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-white text-xl md:text-2xl font-bold">
                    {step.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Description */}
            <p className="text-white text-base md:text-lg mb-8 max-w-xl">
              Ready to trade smarter? Get instant access to global markets with
              reliable tools and 24/5 support.
            </p>

            {/* CTA Button */}
            <div>
              <button className="bg-white text-[#BE050D] px-10 py-4 rounded-full font-bold text-base md:text-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
