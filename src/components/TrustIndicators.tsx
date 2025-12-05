import React from 'react';

const TrustIndicators = () => {
  return (
    <section className="relative">
      {/* Irregular curved white background that covers the hero */}
      <div className="absolute inset-0 -top-40 z-10">
        <svg
          className="absolute bottom-0 left-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,200 C240,160 480,120 720,100 C960,80 1200,60 1440,80 L1440,320 L0,320 Z"
          ></path>
        </svg>
      </div>

      {/* Content - Stock Ticker */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="">
          {/* Ticker items */}
          <div className="flex overflow-x-auto gap-6 md:gap-8 scrollbar-hide">
            {/* Ticker Item 1 */}
            <div className="flex items-center gap-3 min-w-fit bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center flex-shrink-0">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="USD"
                  className="w-6 h-6 object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-sm">USD/EUR</span>
                <span className="text-xs text-gray-500">0.00014</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-6 h-4 text-red-500"
                  viewBox="0 0 24 12"
                  fill="none"
                >
                  <path
                    d="M2 10 L8 4 L14 7 L22 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-red-500 font-semibold text-sm">
                  -234.45
                </span>
              </div>
            </div>

            {/* Ticker Item 2 */}
            <div className="flex items-center gap-3 min-w-fit bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-100 flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-600 font-bold text-lg">₿</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-sm">XAU/USD</span>
                <span className="text-xs text-gray-500">0.00014</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-6 h-4 text-red-500"
                  viewBox="0 0 24 12"
                  fill="none"
                >
                  <path
                    d="M2 10 L8 4 L14 7 L22 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-red-500 font-semibold text-sm">
                  -234.45
                </span>
              </div>
            </div>

            {/* Ticker Item 3 */}
            <div className="flex items-center gap-3 min-w-fit bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center flex-shrink-0">
                <img
                  src="https://flagcdn.com/w40/eu.png"
                  alt="EUR"
                  className="w-6 h-6 object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-sm">USD/EUR</span>
                <span className="text-xs text-gray-500">0.00014</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-6 h-4 text-red-500"
                  viewBox="0 0 24 12"
                  fill="none"
                >
                  <path
                    d="M2 10 L8 4 L14 7 L22 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-red-500 font-semibold text-sm">
                  -234.45
                </span>
              </div>
            </div>

            {/* Ticker Item 4 */}
            <div className="flex items-center gap-3 min-w-fit bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-yellow-100 flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-600 font-bold text-lg">₿</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-sm">XAU/USD</span>
                <span className="text-xs text-gray-500">0.00014</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-6 h-4 text-red-500"
                  viewBox="0 0 24 12"
                  fill="none"
                >
                  <path
                    d="M2 10 L8 4 L14 7 L22 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-red-500 font-semibold text-sm">
                  -234.45
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Access section below */}
      <div className="relative z-10 mt-8 md:mt-12">
        <div className="bg-gradient-to-r from-black via-red-950 to-red-900 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold">
              <span className="text-white">Access </span>
              <span className="text-[#FF4B4B]">17,000+</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
