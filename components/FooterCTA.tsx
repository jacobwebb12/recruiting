import { SITE_CONFIG, HERO_CONTENT } from '@/lib/constants'

export default function FooterCTA() {
  return (
    <section className="py-20 px-4 bg-primary-500">
      <div className="max-w-4xl mx-auto text-center">
        {/* 2Way Logo */}
        <div className="mb-8">
          <img 
            src="/2way.png" 
            alt="2Way Lacrosse" 
            className="h-16 md:h-20 mx-auto filter brightness-0 invert"
          />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Stand Out?
        </h2>
        <p className="text-xl text-primary-50 mb-10 max-w-2xl mx-auto">
          Get your professional recruiting highlight and make the best first impression with college coaches
        </p>
        
        <a
          href={SITE_CONFIG.orderFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white hover:bg-gray-100 text-primary-500 font-bold py-4 px-12 rounded-2xl text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          {HERO_CONTENT.primaryCta}
        </a>
      </div>
    </section>
  )
} 