'use client'

import { HERO_CONTENT, SITE_CONFIG } from '@/lib/constants'

interface HeroProps {
  onSecondaryCtaClick: () => void
}

export default function Hero({ onSecondaryCtaClick }: HeroProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/commits.jpg')",
        }}
      />
      
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* 2Way Logo */}
        <div className="mb-8">
          <img 
            src="/2way.png" 
            alt="2Way Lacrosse" 
            className="h-20 md:h-24 mx-auto filter brightness-0 invert"
          />
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          {HERO_CONTENT.title}
        </h1>
        
        <p className="text-xl md:text-2xl lg:text-3xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed">
          {HERO_CONTENT.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={SITE_CONFIG.orderFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            {HERO_CONTENT.primaryCta}
          </a>
          
          <button
            onClick={onSecondaryCtaClick}
            className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-2xl text-lg border-2 border-white/30 transition-all duration-200 transform hover:scale-105 backdrop-blur-sm"
          >
            {HERO_CONTENT.secondaryCta}
          </button>
        </div>
      </div>
    </section>
  )
} 