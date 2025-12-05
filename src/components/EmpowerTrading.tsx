const EmpowerTrading = () => {
  const features = [
    {
      iconSrc: '/assets/chart.svg',
      title: 'Charting tools and indicators',
      description:
        'Sharpen your analysis with an array of intuitive charts, drawing tools and 100+ indicators.',
    },
    {
      iconSrc: '/assets/leverage.svg',
      title: 'Get flexible leverage',
      description:
        'Trade larger positions and maximise your return potential with lower margin requirements.',
    },
    {
      iconSrc: '/assets/clock.svg',
      title: 'Round-the-clock support',
      description:
        'Our dedicated experts are available 24/5 to guide and assist you at every step.',
    },
    {
      iconSrc: '/assets/bell.svg',
      title: 'Customisable price alerts',
      description:
        'Set real-time alerts to track asset movements and stay ahead with your strategy.',
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Background gradient circles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Empower Your Trading
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Unlock advanced tools, insights, and support to maximise your
            trading potential.
          </p>
        </div>

        {/* Features Grid with Center Logo */}
        <div className="relative">
          {/* Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
            {/* Top Left */}
            <div className="flex flex-col items-center text-center">
              <div className="max-w-md">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <img
                    src={features[0].iconSrc}
                    alt={features[0].title}
                    className="w-full h-full opacity-70"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{features[0].title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {features[0].description}
                </p>
              </div>
            </div>

            {/* Top Right */}
            <div className="flex flex-col items-center text-center">
              <div className="max-w-md">
                <div className="w-16 h-16 mb-4 mx-auto flex items-center justify-center">
                  <img
                    src={features[1].iconSrc}
                    alt={features[1].title}
                    className="w-full h-full opacity-70"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{features[1].title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {features[1].description}
                </p>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="flex flex-col items-center text-center">
              <div className="max-w-md">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <img
                    src={features[2].iconSrc}
                    alt={features[2].title}
                    className="w-full h-full opacity-70"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{features[2].title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {features[2].description}
                </p>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="flex flex-col items-center text-center">
              <div className="max-w-md">
                <div className="w-16 h-16 mb-4 mx-auto flex items-center justify-center">
                  <img
                    src={features[3].iconSrc}
                    alt={features[3].title}
                    className="w-full h-full opacity-70"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{features[3].title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {features[3].description}
                </p>
              </div>
            </div>
          </div>

          {/* Center Logo Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
            <div className="relative flex h-32 w-32 items-center justify-center">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-600 to-red-800 opacity-30 blur-xl" />

              {/* Main circle with border */}
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/20 bg-gradient-to-br from-red-600 to-red-800">
                {/* Logo placeholder - replace with actual logo */}
                <div className="text-white text-4xl font-bold">W</div>
              </div>
            </div>
          </div>

          {/* Connecting Lines */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            {/* Horizontal line */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent"></div>
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-red-600/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmpowerTrading;
