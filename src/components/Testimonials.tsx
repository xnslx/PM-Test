import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Adam Keller',
      initials: 'AK',
      content:
        "I'm new in trading and I really like that Premier let me start small. I can trade crypto and few other assets easy. Withdrawls are quick too. Help Center is simple to use and I learned a lot from there.",
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-pink-50',
      borderGradient: 'from-pink-200 to-pink-300',
    },
    {
      name: 'Lucas Vermeer',
      initials: 'LV',
      content:
        'Premier works well for me. KYC was fast and support people (Thx milos!) 😊 helped me right away when I had a question. I was able to deposit and start trading in same day. Withdrawal came to my bank after 2 days. All smooth.',
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'David Lorens',
      initials: 'DL',
      content:
        "Been using Premier for about 3 months now. Card deposits go through right away which is nice. I show in balance within a minute. I withdraw my profit each month and it's always in my bank by end of day. Very happy.",
      icon: '/assets/icons/Email.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Marco Lazzari',
      initials: 'ML',
      content:
        'My experince with PM is perfect so far. Payouts come same day few hours max. Works good with both crypto and credit card. You can take money out many times per day and no hidden fees. Spreads are ok too 😊',
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Petar Ilic',
      initials: 'PI',
      content:
        "I think Premier's trading cost are low compare to others. Spreads are good on most pairs, deposit is free, for withdraw they have a small fee but it's fine. Thanks guys.",
      icon: '/assets/icons/Email.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Mark "Clips" Renard',
      initials: 'MR',
      content:
        'Premier is a serious broker. Web platform looks nice and runs good. Support reply quick and helpful. Sometimes small slippage in busy time but nothing crazy. Commisions are low so I stay here.',
      icon: '/assets/icons/Email.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'TradeAce92',
      initials: 'TA',
      content:
        "Good service 😊 Never had a single problem with withdraw. Usually takes under 24 hours. You get update when it's submitted and when it's done. Got many assets to trade and the spreads are not bad. And mT5. Thank you!",
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Shivani Kaur',
      initials: 'SK',
      content:
        'Multiple withdraws made, all success. Used both bank and international transfer. Also few friends joined from my referral and no issue for them. Been here long time, still all fine.',
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Mateusz Durek',
      initials: 'MD',
      content:
        'Deposit and withdraws are fast. One time my paypol came before my bank even show the deduction lol. Trade speed is good and data feed fast too. Feels like pro level broker.',
      icon: '/assets/icons/Email.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'TradeAce92',
      initials: 'TA',
      content:
        "Good service 😊 Never had a single problem with withdraw. Usually takes under 24 hours. You get update when it's submitted and when it's done. Got many assets to trade and the spreads are not bad. And mT5. Thank you!",
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Shivani Kaur',
      initials: 'SK',
      content:
        'Multiple withdraws made, all success. Used both bank and international transfer. Also few friends joined from my referral and no issue for them. Been here long time, still all fine.',
      icon: '/assets/icons/Headphone.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
    {
      name: 'Mateusz Durek',
      initials: 'MD',
      content:
        'Deposit and withdraws are fast. One time my paypol came before my bank even show the deduction lol. Trade speed is good and data feed fast too. Feels like pro level broker.',
      icon: '/assets/icons/Email.svg',
      bgColor: 'bg-white',
      borderGradient: 'from-gray-200 to-gray-200',
    },
  ];

  const cardsPerPage = 9;
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex * cardsPerPage,
    (currentIndex + 1) * cardsPerPage
  );

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-pink-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="max-w-xl flex flex-col mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What <span className="text-[#FF4B4B]">Premier</span> Traders are
              saying about us
            </h2>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
              Join a growing community of professionals who rely on our platform
              to trade smarter every day.
            </p>
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#FF4B4B] hover:bg-pink-50 transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#FF4B4B] hover:bg-pink-50 transition-all"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`${testimonial.bgColor} rounded-2xl border bg-gradient-to-br ${testimonial.borderGradient} p-[1px] hover:shadow-lg transition-all duration-300`}
            >
              <div className="bg-white rounded-2xl p-6 h-full flex flex-col">
                {/* Content */}
                <p className="text-sm md:text-base text-gray-700 mb-6 leading-relaxed flex-1">
                  {testimonial.content}
                </p>

                {/* Divider */}
                <div className="w-full h-[1px] bg-gradient-to-r from-pink-200 via-pink-300 to-pink-200 mb-4"></div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">
                        {testimonial.initials}
                      </span>
                    </div>
                    {/* Name */}
                    <div className="font-bold text-gray-900 text-sm">
                      {testimonial.name}
                    </div>
                  </div>
                  {/* Icon */}
                  <img
                    src={testimonial.icon}
                    alt="Contact icon"
                    className="w-6 h-6"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Star rating at bottom */}
        <div className="flex justify-center mt-8">
          <div className="text-green-500 text-2xl">⭐</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
