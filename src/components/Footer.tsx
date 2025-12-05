import React from 'react';
import { Facebook, Linkedin, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Quick links': ['About Us', 'Our Markets', 'Platforms', 'Pricing'],
    Support: ['Help Center', 'FAQs', 'Terms & Conditions', 'Privacy Policy'],
    Company: ['Careers', 'News & Updates', 'Partnerships', 'Legal Documents'],
  };

  const paymentMethods = [
    {
      name: 'PayPal',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg',
    },
    {
      name: 'Mastercard',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
    },
    {
      name: 'Skrill',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Skrill_logo.svg',
    },
    {
      name: 'Apple Pay',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_logo.svg',
    },
    {
      name: 'Visa',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg',
    },
  ];

  return (
    <footer className="bg-black text-white">
      {/* Red divider */}
      <div className="w-full h-2 bg-[#FF4B4B]"></div>

      <div className="w-full max-w-[1441px] mx-auto px-8">
        {/* Payment methods section */}
        <div className="py-12 border-b border-gray-800">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {paymentMethods.map((method, index) => (
              <div key={index} className="h-12 flex items-center">
                <img
                  src={method.logo}
                  alt={method.name}
                  className="h-8 md:h-10 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 lg:grid-cols-[425px_1fr] gap-12 lg:gap-24">
          {/* Left section - Company info */}
          <div className="flex flex-col gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#FF4B4B] transform -skew-x-12"></div>
                <div className="w-8 h-8 bg-[#FF4B4B] transform -skew-x-12"></div>
              </div>
              <span className="text-xl font-bold">
                premier
                <br />
                markets
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              CFDs are complex instruments and come with a high risk of losing
              money rapidly due to leverage. 21.38% of retail investor accounts
              generate profits when trading CFDs with this provider. You should
              consider whether you understand how CFDs work and whether you can
              afford to take the high risk of losing your money.
            </p>

            {/* Social icons */}
            <div className="flex gap-4 mt-2">
              {[
                { Icon: Facebook, color: 'hover:bg-blue-600' },
                { Icon: Linkedin, color: 'hover:bg-blue-700' },
                { Icon: Instagram, color: 'hover:bg-pink-600' },
                { Icon: Youtube, color: 'hover:bg-red-600' },
                { Icon: Twitter, color: 'hover:bg-sky-500' },
              ].map(({ Icon, color }, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-11 h-11 bg-gray-900 rounded-full flex items-center justify-center ${color} transition-all`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right section - Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-16">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="font-bold text-white mb-4 text-base">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section - Legal text */}
        <div className="border-t border-gray-800 py-8">
          <div className="space-y-4 text-gray-500 text-xs leading-relaxed">
            <p>
              CFDs are complex instruments and come with a high risk of losing
              money rapidly due to leverage. 21.38% of retail investor accounts
              generate profits when trading CFDs with this provider. You should
              consider whether you understand how CFDs work and whether you can
              afford to take the high risk of losing your money.
            </p>
            <p>
              Premier Markets Ltd. trading as Premier Markets is a company
              incorporated under company number: A000003075 in Anguilla. Our
              registered office is located at Anguilla, The Valley, Kismet
              House, Sandy Hill, P.O.Box P.O.Box 174.The information on this
              site is not directed at residents of Russia, Afghanistan, Belgium,
              Canada, India, United States or any country or jurisdiction where
              such distribution or use would be contrary to local law, sanctions
              or regulation.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 py-6">
          <p className="text-center text-gray-500 text-sm">
            Copyright © 2025 Premier Markets - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
