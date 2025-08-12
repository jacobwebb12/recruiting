import { OFFER_CONTENT, SITE_CONFIG } from '@/lib/constants'

export default function OfferCard() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* 2Way Logo */}
          <div className="text-center mb-8">
            <img 
              src="/2way.png" 
              alt="2Way Lacrosse" 
              className="h-16 md:h-20 mx-auto mb-4"
            />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">
            {OFFER_CONTENT.title}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-4">
              {OFFER_CONTENT.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary-600 mb-2">$500</div>
                <p className="text-gray-600 text-lg">Professional Quality</p>


              </div>
            </div>
          </div>
          
          <div className="text-center">
            <a
              href={SITE_CONFIG.orderFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-12 rounded-2xl text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {OFFER_CONTENT.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
} 