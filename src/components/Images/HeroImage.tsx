import React from 'react';

import heroImage from '@/assets/hero.png';

export default function HeroImageComponent() {
  return <img src={heroImage} alt="hero" loading="lazy" />;
}
