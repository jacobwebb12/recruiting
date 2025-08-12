import { ABOUT_CONTENT } from '@/lib/constants'

export default function AboutCards() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Card A */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-10 shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {ABOUT_CONTENT.cardA.title}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {ABOUT_CONTENT.cardA.body}
            </p>
          </div>
          
          {/* Card B */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-10 shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {ABOUT_CONTENT.cardB.title}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {ABOUT_CONTENT.cardB.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
} 