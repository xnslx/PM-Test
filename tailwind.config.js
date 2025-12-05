/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Brand Colors
      colors: {
        brand: {
          primary: '#ED1D25',
          'primary-dark': '#BE050D',
          'primary-darker': '#580000',
          'primary-light': '#FF4B4B',
          'primary-lighter': '#FFDADA',
        },
        surface: {
          light: '#FFF7F7',
          'pink-light': '#FEF2F2',
        },
      },

      // Typography System
      fontFamily: {
        sans: ['Urbanist', 'system-ui', 'sans-serif'],
        display: ['Gilroy-Bold', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        // Display sizes (Hero titles using Gilroy-Bold)
        'display-xl': [
          '70px',
          {
            lineHeight: '102%',
            letterSpacing: '-3%',
            fontWeight: '400',
          },
        ],
        'display-lg': [
          '60px',
          {
            lineHeight: '102%',
            letterSpacing: '-3%',
            fontWeight: '400',
          },
        ],
        'display-md': [
          '50px',
          {
            lineHeight: '102%',
            letterSpacing: '-2%',
            fontWeight: '400',
          },
        ],
        'display-sm': [
          '40px',
          {
            lineHeight: '102%',
            letterSpacing: '-2%',
            fontWeight: '400',
          },
        ],

        // Heading sizes (Section titles using Gilroy-Bold)
        'heading-xl': [
          '48px',
          {
            lineHeight: '110%',
            letterSpacing: '-2%',
            fontWeight: '700',
          },
        ],
        'heading-lg': [
          '36px',
          {
            lineHeight: '110%',
            letterSpacing: '-1%',
            fontWeight: '700',
          },
        ],
        'heading-md': [
          '28px',
          {
            lineHeight: '110%',
            letterSpacing: '-1%',
            fontWeight: '700',
          },
        ],
        'heading-sm': [
          '24px',
          {
            lineHeight: '110%',
            letterSpacing: '0%',
            fontWeight: '700',
          },
        ],

        // Body text (Urbanist)
        'body-lg': [
          '18px',
          {
            lineHeight: '150%',
            letterSpacing: '0%',
            fontWeight: '400',
          },
        ],
        'body-md': [
          '16px',
          {
            lineHeight: '150%',
            letterSpacing: '0%',
            fontWeight: '400',
          },
        ],
        'body-sm': [
          '14px',
          {
            lineHeight: '140%',
            letterSpacing: '0%',
            fontWeight: '400',
          },
        ],
        'body-xs': [
          '12px',
          {
            lineHeight: '130%',
            letterSpacing: '0%',
            fontWeight: '400',
          },
        ],

        // Tagline/Subheading (Urbanist)
        'tagline-lg': [
          '20px',
          {
            lineHeight: '120%',
            letterSpacing: '0%',
            fontWeight: '500',
          },
        ],
        'tagline-md': [
          '18px',
          {
            lineHeight: '120%',
            letterSpacing: '0%',
            fontWeight: '500',
          },
        ],
        'tagline-sm': [
          '16px',
          {
            lineHeight: '120%',
            letterSpacing: '0%',
            fontWeight: '500',
          },
        ],
      },

      // Button Typography
      fontWeight: {
        button: '600', // SemiBold for buttons
      },

      // Spacing Scale (following 8px grid system)
      spacing: {
        18: '4.5rem', // 72px
        22: '5.5rem', // 88px
        26: '6.5rem', // 104px
        30: '7.5rem', // 120px
      },

      // Border Radius
      borderRadius: {
        xl: '1rem', // 16px
        '2xl': '1.5rem', // 24px
        '3xl': '2rem', // 32px
        '4xl': '2.5rem', // 40px
      },

      // Box Shadow
      boxShadow: {
        card: '0px 4px 24px rgba(0, 0, 0, 0.08)',
        'card-hover': '0px 8px 32px rgba(0, 0, 0, 0.12)',
        button: '0px 4px 14px rgba(237, 29, 37, 0.25)',
        'button-hover': '0px 6px 20px rgba(237, 29, 37, 0.35)',
      },

      // Gradient Backgrounds
      backgroundImage: {
        'gradient-primary':
          'linear-gradient(148.82deg, #FF0000 48.19%, #871115 99.55%)',
        'gradient-hero':
          'linear-gradient(135deg, #BE050D 0%, #ED1D25 50%, #580000 100%)',
        'gradient-dark':
          'linear-gradient(180deg, #1a1a1a 0%, #2a2a2a 50%, #FF4B4B 100%)',
      },

      // Animation
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-delayed': 'float-delayed 3s ease-in-out infinite 0.5s',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
    },
  },
  plugins: [],
};
