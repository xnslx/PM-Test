import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useActionState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formDate: any) => {
      return { success: true };
    },
    { success: false }
  );

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            {/* Left - Account type tabs */}
            <div className="flex items-center gap-6">
              <button className="text-[#FF4B4B] font-semibold text-sm border-b-2 border-[#FF4B4B] pb-3 pt-3">
                Personal
              </button>
              <button className="text-gray-600 font-semibold text-sm hover:text-gray-900 pb-3 pt-3">
                Institutional
              </button>
            </div>

            {/* Right - Links and language */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-gray-700 text-sm hover:text-gray-900">
                WebTrader
              </a>
              <a href="#" className="text-gray-700 text-sm hover:text-gray-900">
                Support
              </a>
              <a href="#" className="text-gray-700 text-sm hover:text-gray-900">
                Open Demo
              </a>
              <div className="flex items-center gap-2">
                <img
                  src="https://flagcdn.com/w40/ae.png"
                  alt="EN"
                  className="w-5 h-5 rounded-full"
                />
                <span className="text-gray-700 text-sm font-medium">EN</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="w-6 h-6 bg-[#FF4B4B] transform -skew-x-12"></div>
              <div className="w-6 h-6 bg-[#FF4B4B] transform -skew-x-12"></div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-gray-900">premier</span>
              <span className="text-lg font-bold text-gray-900">markets</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button className="flex items-center gap-1 text-gray-700 hover:text-[#FF4B4B] transition-colors font-medium">
              Trading
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1 text-gray-700 hover:text-[#FF4B4B] transition-colors font-medium">
              Discover
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1 text-gray-700 hover:text-[#FF4B4B] transition-colors font-medium">
              Promotions
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1 text-gray-700 hover:text-[#FF4B4B] transition-colors font-medium">
              Company
              <ChevronDown className="w-4 h-4" />
            </button>
            <a
              href="#"
              className="flex items-center gap-2 text-[#FF4B4B] hover:text-[#E63939] transition-colors font-semibold"
            >
              Partner with us
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path
                  d="M6 3L11 8L6 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              className="bg-[#FF4B4B] text-white px-8 py-3 rounded-full hover:bg-[#E63939] transition-colors font-semibold"
              formAction={formAction}
              disabled={isPending}
            >
              {isPending ? 'Registering...' : 'Register'}
            </button>
            <button className="flex flex-col items-center justify-center gap-1 w-10 h-10">
              <div className="w-6 h-6 rounded-full bg-gradient-to-b from-pink-200 to-pink-100"></div>
              <div className="w-8 h-4 rounded-full bg-[#FF4B4B]"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#"
              className="block text-gray-700 hover:text-[#FF4B4B] py-2 font-medium"
            >
              Trading
            </a>
            <a
              href="#"
              className="block text-gray-700 hover:text-[#FF4B4B] py-2 font-medium"
            >
              Discover
            </a>
            <a
              href="#"
              className="block text-gray-700 hover:text-[#FF4B4B] py-2 font-medium"
            >
              Promotions
            </a>
            <a
              href="#"
              className="block text-gray-700 hover:text-[#FF4B4B] py-2 font-medium"
            >
              Company
            </a>
            <a
              href="#"
              className="block text-[#FF4B4B] hover:text-[#E63939] py-2 font-semibold"
            >
              Partner with us →
            </a>
            <div className="pt-4">
              <button className="w-full bg-[#FF4B4B] text-white py-3 rounded-full hover:bg-[#E63939] font-semibold">
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
