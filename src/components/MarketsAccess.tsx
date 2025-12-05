import { DollarSign, TrendingUp, PieChart, ArrowUpRight } from 'lucide-react';

const MarketsAccess = () => {
  const features = [
    {
      iconSrc: '/assets/icons/Coin.svg',
      title: 'Forex',
      description:
        "Trade the world's largest financial market. Access deep liquidity, tight spreads, and constant opportunity across major and minor currency pairs.",
    },
    {
      iconSrc: '/assets/icons/Graph Ascend.svg',
      title: 'Stocks',
      description:
        "From Wall Street to global tech leaders, follow the world's leading companies and react to market moves in real time.",
    },
    {
      iconSrc: '/assets/icons/Analytics Pie.svg',
      title: 'Indices',
      description:
        'Trade major global indices with deep liquidity, precise execution, and competitive spreads across key markets.',
    },
    {
      iconSrc: '/assets/icons/Earth.svg',
      title: 'Commodities',
      description:
        'Tap into global demand and supply trends by trading essential resources such as oil, gas, and agricultural products.',
    },
  ];

  const badges = [
    { icon: DollarSign, text: '$0 Deposit Fees' },
    { icon: TrendingUp, text: 'Spreads from 0.0 pips' },
    { icon: PieChart, text: 'Secure Funds' },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-900 via-red-950 to-gray-900 text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="max-w-xl flex flex-col mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Access <span className="text-red-500">17,000+</span> markets all
              in one
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Trade forex, shares, indices, and commodities with competitive
              spreads, deep liquidity, and seamless execution.
            </p>
          </div>
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-6 py-3 bg-red-900/30 border border-red-700 rounded-full backdrop-blur-sm hover:bg-red-900/50 transition-all"
              >
                <badge.icon className="w-5 h-5 text-red-400" />
                <span className="text-sm font-semibold">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white text-gray-900 rounded-3xl p-8 border-2 border-transparent hover:border-red-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(225,29,37,0.3)]"
            >
              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <img
                    src={feature.iconSrc}
                    alt={feature.title}
                    className="w-8 h-8"
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  {feature.description}
                </p>

                {/* Arrow button - always at bottom */}
                <div className="flex items-center justify-center w-12 h-12 bg-gray-200 rounded-full group-hover:bg-red-600 transition-all duration-300 cursor-pointer mt-auto">
                  <ArrowUpRight className="w-6 h-6 text-gray-400 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketsAccess;
