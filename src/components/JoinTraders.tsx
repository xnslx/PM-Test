const JoinTraders = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-gray-900">
              Join <span className="text-red-600">50,000+</span> traders who
              trust us
            </h2>
          </div>

          <div className="lg:text-left">
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Experience advanced trading tools, transparent and competitive
              pricing, lightning-fast execution, and dedicated support trusted
              by traders worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-all shadow-lg">
                Start Trading
              </button>
              <button className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-full font-semibold hover:bg-red-50 transition-all">
                Try Demo Account
              </button>
            </div>
          </div>
        </div>

        {/* Red Card with Image */}
        <div className="relative bg-gradient-to-br from-red-600 to-red-700 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2 items-center">
            {/* Left side - Image */}
            <div className="relative h-64 lg:h-96">
              <img
                src="/assets/joinTrader.png"
                alt="Trader"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>

            {/* Right side - Content */}
            <div className="p-8 lg:p-12 text-white">
              <h3 className="text-3xl sm:text-4xl font-bold mb-6">
                Everything you need to trade the markets
              </h3>
              <button
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-red-600 transition-all"
                style={{
                  boxShadow: `
                  inset 0px 2px 5px 0px rgba(255, 7, 7, 0.75),
                  inset 0px 4px 24px 0px rgba(152, 14, 14, 0.25),
                  0px 4px 24px 0px rgba(255, 74, 74, 0.25),
                  inset 0px 3px 10px 0px rgba(255, 255, 255, 0.25),
                  0px 4px 34px 0px rgba(255, 0, 0, 0.25),
                  0px 4px 34px 0px rgba(255, 255, 255, 0.25)
                `,
                }}
              >
                Explore Accounts
              </button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-800 rounded-full blur-3xl opacity-30"></div>
        </div>
      </div>
    </section>
  );
};

export default JoinTraders;
