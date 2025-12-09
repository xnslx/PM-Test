import { TrendingUp, ArrowRight, Repeat } from 'lucide-react';
import { useState, useOptimistic } from 'react';

const OurMarkets = () => {
  const [activeTab, setActiveTab] = useState('Most Traded');

  const [optimisticTab, setOptimisticTab] = useOptimistic(activeTab);

  const tabs = [
    'Most Traded',
    'Commodities',
    'Indices',
    'Cryptocurrencies',
    'Shares',
    'ETFs',
  ];

  const cryptoMarkets = [
    {
      icon: '₿',
      name: 'BTC',
      fullName: 'Bitcoin',
      price: 'P 524,0',
      change: '+3,25%',
      positive: true,
    },
    {
      icon: '₿',
      name: 'BTC',
      fullName: 'Bitcoin',
      price: 'P 524,0',
      change: '+3,25%',
      positive: true,
    },
    {
      icon: '₿',
      name: 'BTC',
      fullName: 'Bitcoin',
      price: 'P 524,0',
      change: '+3,25%',
      positive: true,
    },
    {
      icon: '₿',
      name: 'BTC',
      fullName: 'Bitcoin',
      price: 'P 524,0',
      change: '+3,25%',
      positive: true,
    },
    {
      icon: 'Ξ',
      name: 'ETH',
      fullName: 'Ethereum',
      price: 'P 524,0',
      change: '+3,25%',
      positive: true,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Our Markets
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            Stay informed with the data that matters, on 17,000+ markets. Get
            the latest news, trader sentiment, spreads, price action and much
            more.
          </p>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setOptimisticTab(tab);
                  setActiveTab(tab);
                }}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-red-600 hover:bg-red-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Crypto List */}
          <div className="space-y-4">
            {/* Featured BTC Card */}
            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-2xl font-bold">
                    ₿
                  </div>
                  <div>
                    <div className="font-bold text-lg">BTC</div>
                    <div className="text-sm text-red-100">Bitcoin</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-xl">P 524,0</div>
                  <div className="text-green-300 text-sm">+3,25%</div>
                </div>
              </div>
            </div>

            {/* Regular Cards */}
            {cryptoMarkets.slice(0, 4).map((market, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-red-600 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                      {market.icon}
                    </div>
                    <div>
                      <div className="font-bold text-lg text-gray-900">
                        {market.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {market.fullName}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-xl text-gray-900">
                      {market.price}
                    </div>
                    <div className="text-green-600 text-sm">
                      {market.change}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* ETH Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-red-600 hover:shadow-lg transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                    Ξ
                  </div>
                  <div>
                    <div className="font-bold text-lg text-gray-900">ETH</div>
                    <div className="text-sm text-gray-500">Ethereum</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-xl text-gray-900">P 524,0</div>
                  <div className="text-green-600 text-sm">+3,25%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column - Gold Card + Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gold Trading Card */}
            <div className="relative bg-gradient-to-br from-red-950 to-red-900 rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
              {/* Background Image/Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute right-0 top-0 w-64 h-64 bg-yellow-600 rounded-full blur-3xl"></div>
              </div>

              <div className="relative z-10 grid md:grid-cols-3 gap-6 items-center">
                <div>
                  <h3 className="text-4xl font-bold mb-2">Gold</h3>
                </div>

                <div className="bg-red-600 rounded-2xl p-6">
                  <div className="text-sm mb-2">Buy</div>
                  <div className="text-3xl font-bold flex items-center gap-2">
                    3773.31 <TrendingUp className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 text-gray-900">
                  <div className="text-sm mb-2">Sell</div>
                  <div className="text-3xl font-bold flex items-center gap-2">
                    3773.61 <TrendingUp className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4">
                <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Repeat className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="text-gray-500">Buyers</span>{' '}
                <span className="font-bold">66.93%</span>{' '}
                <span className="text-green-600">Low: 3686.38</span>
              </div>
              <div>
                <span className="text-gray-500">Seller</span>{' '}
                <span className="font-bold">66.93%</span>{' '}
                <span className="text-red-600">High: 3788.96</span>
              </div>
              <button className="flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all">
                Browse all markets <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Chart */}
            <div className="relative bg-white border-2 border-purple-500 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="font-bold text-gray-900">XAU/USD</div>
                <div className="flex gap-2">
                  {['1d', '1h', '4h', '1m', '5m', '15m', '30m', '1w'].map(
                    (period, index) => (
                      <button
                        key={period}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          index === 1
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}
                      >
                        {period}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Chart Area */}
              <div className="relative h-64">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 1000 200"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id="chartGradient"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  <line
                    x1="0"
                    y1="40"
                    x2="1000"
                    y2="40"
                    stroke="#e5e7eb"
                    strokeDasharray="4"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="80"
                    x2="1000"
                    y2="80"
                    stroke="#e5e7eb"
                    strokeDasharray="4"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="120"
                    x2="1000"
                    y2="120"
                    stroke="#e5e7eb"
                    strokeDasharray="4"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="160"
                    x2="1000"
                    y2="160"
                    stroke="#e5e7eb"
                    strokeDasharray="4"
                    strokeWidth="1"
                  />

                  {/* Chart line */}
                  <path
                    d="M 0 120 Q 100 100, 200 110 T 400 90 T 600 70 T 700 80 T 900 60 L 1000 50"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3"
                  />
                  <path
                    d="M 0 120 Q 100 100, 200 110 T 400 90 T 600 70 T 700 80 T 900 60 L 1000 50 L 1000 200 L 0 200 Z"
                    fill="url(#chartGradient)"
                  />

                  {/* Vertical indicator line */}
                  <line
                    x1="600"
                    y1="0"
                    x2="600"
                    y2="200"
                    stroke="#fca5a5"
                    strokeWidth="2"
                    opacity="0.5"
                  />
                </svg>

                {/* Price tooltip */}
                <div className="absolute top-12 left-1/2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
                  $1,425.00
                  <div className="text-xs opacity-80">28 Oct 2023</div>
                </div>
              </div>

              {/* Month labels */}
              <div className="flex justify-between text-xs text-red-600 mt-2">
                {[
                  'Jan',
                  'Feb',
                  'Mar',
                  'Apr',
                  'May',
                  'Jun',
                  'Jul',
                  'Aug',
                  'Sep',
                  'Oct',
                  'Nov',
                  'Dec',
                ].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>

              <div className="text-xs text-gray-400 text-center mt-4">
                ⓘ Past performance is not a reliable indicator of future results
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMarkets;
