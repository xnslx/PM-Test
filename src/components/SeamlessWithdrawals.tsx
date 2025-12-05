import { Zap, Shield, Sparkles } from 'lucide-react';

const SeamlessWithdrawals = () => {
  const features = [
    {
      icon: Zap,
      title: 'Ultra-Fast Processing',
      description:
        'Over 99% of withdrawals processed within 24 hours, based on verified 2025 internal performance data.',
    },
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description:
        'Tier 1 banking and custody partners keep your funds protected at every stage.',
    },
    {
      icon: Sparkles,
      title: 'Effortless Access',
      description:
        'Enjoy quick withdrawals with no hidden fees and a smooth, seamless process.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite 0.5s;
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-red-600 font-semibold mb-4">
            Access your funds anytime, anywhere.
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900">
            Seamless Withdrawals
          </h2>
        </div>

        {/* Content */}
        <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
          {/* Background decorative element */}
          <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-20">
            <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-red-400 to-orange-400 rounded-full blur-3xl"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left Column - Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-4 p-6 rounded-2xl border border-pink-100 transition-all duration-300 cursor-pointer"
                  style={{
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      'rgba(255, 255, 255, 0.7)';
                    const iconDiv = e.currentTarget.querySelector(
                      '.icon-bg'
                    ) as HTMLElement;
                    const iconElement = e.currentTarget.querySelector(
                      '.icon-color'
                    ) as HTMLElement;
                    if (iconDiv) {
                      iconDiv.style.background =
                        'linear-gradient(148.82deg, #FF0000 48.19%, #871115 99.55%)';
                    }
                    if (iconElement) {
                      iconElement.style.color = '#FFFFFF';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    const iconDiv = e.currentTarget.querySelector(
                      '.icon-bg'
                    ) as HTMLElement;
                    const iconElement = e.currentTarget.querySelector(
                      '.icon-color'
                    ) as HTMLElement;
                    if (iconDiv) {
                      iconDiv.style.background = '#FF00001A';
                    }
                    if (iconElement) {
                      iconElement.style.color = '#DC2626';
                    }
                  }}
                >
                  <div
                    className="icon-bg w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: '#FF00001A',
                      border: '1px solid #FFDADA',
                    }}
                  >
                    <feature.icon className="icon-color w-6 h-6 text-red-600 transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column - Phone Mockup */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-4xl lg:max-w-5xl">
                {/* Bigger mobile hand */}
                <img
                  src="/assets/mobileHand.png"
                  alt="Withdrawal App Interface"
                  className="w-full h-auto relative z-10 scale-125 lg:scale-150"
                />

                {/* Floating Mastercard */}
                <img
                  src="/assets/mastercard.svg"
                  alt="Mastercard"
                  className="absolute top-24 right-16 w-36 lg:w-40 z-20 animate-float"
                />

                {/* Floating person card */}
                <img
                  src="/assets/person.svg"
                  alt="Withdrawal Completed"
                  className="absolute bottom-40 left-4 w-56 lg:w-64 z-20 animate-float-delayed"
                />
              </div>

              {/* Decorative swirl behind phone */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-96 h-96 bg-gradient-to-br from-orange-400 to-red-500 rounded-full blur-3xl opacity-30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeamlessWithdrawals;
