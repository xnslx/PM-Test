import React from 'react';

const DailyUpdatesSection: React.FC = () => {
  return (
    <section className="w-full flex justify-center bg-[linear-gradient(180deg,#FFFFFF_0%,#FFF7F7_43.1%,#FFFFFF_77.95%)]">
      <div className="w-full max-w-7xl px-4 md:px-8 py-16 md:py-20">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#FF4B4B] mb-2">
              Daily Updates
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111]">
              Everything you need to trade the markets
            </h2>
          </div>

          <button className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#FF4B4B] hover:gap-3 transition-all">
            <span>View all</span>
            <svg
              className="w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 3L11 8L5 13"
                stroke="#FF4B4B"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Top row: left news card + main video card */}
        <div className="grid gap-6 lg:grid-cols-[380px_1fr] items-start">
          {/* Left news card */}
          <article className="bg-white rounded-[32px] border border-gray-200 shadow-[0px_4px_24px_rgba(0,0,0,0.08)] w-full overflow-hidden hover:shadow-[0px_8px_32px_rgba(0,0,0,0.12)] transition-shadow">
            <div className="h-[200px] w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop"
                alt="Dubai Financial Market building"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-6 py-5">
              <p className="text-xs text-gray-400 mb-2">03 October 2025</p>
              <h3 className="text-base font-bold text-[#111111] mb-3 leading-snug">
                Gulf markets end mixed on Ukraine ceasefire hopes, tariff fears
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Stock markets in the Gulf ended mixed on Wednesday, buoyed by
                Ukraine's readiness to support a proposal for...
              </p>
              <button className="text-sm font-semibold text-[#FF4B4B] hover:text-[#E63939] transition-colors">
                Read more
              </button>
            </div>
          </article>

          {/* Main video card */}
          <div className="relative w-full h-[340px] lg:h-[455px] bg-white rounded-[32px] border border-gray-200 shadow-[0px_4px_24px_rgba(0,0,0,0.08)] overflow-hidden group hover:shadow-[0px_8px_32px_rgba(0,0,0,0.12)] transition-shadow">
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
                alt="Trading platform interface"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60"></div>
            </div>

            {/* Play button */}
            <button className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#FF4B4B] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 md:w-10 md:h-10 ml-1"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 9L22 16L12 23V9Z"
                    fill="white"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom wide card */}
        <div className="mt-6">
          <div className="relative w-full h-[200px] lg:h-[230px] bg-white rounded-[32px] border border-gray-200 shadow-[0px_4px_24px_rgba(0,0,0,0.08)] overflow-hidden hover:shadow-[0px_8px_32px_rgba(0,0,0,0.12)] transition-shadow">
            {/* Dark gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#FF4B4B]"></div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center justify-between px-6 md:px-10 lg:px-12">
              <div className="max-w-2xl">
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-white mb-3">
                  Premier Market – Market Cap Weighted PR (BKP)
                </h3>
                <p className="text-xs md:text-sm text-white/80 mb-4 leading-relaxed">
                  Stay ahead of the latest tech trends with our algorithmically
                  selected portfolio of the 15 top tech stocks each month.
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-white/60">
                  <span>Google</span>
                  <span>Trending</span>
                  <span>investing.com</span>
                </div>
              </div>

              {/* Phone image placeholder */}
              <div className="hidden md:block w-44 lg:w-56 h-full flex items-center justify-center">
                <div className="relative w-full h-[160px] lg:h-[180px] rounded-[20px] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=400&fit=crop"
                    alt="Mobile trading app"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyUpdatesSection;
