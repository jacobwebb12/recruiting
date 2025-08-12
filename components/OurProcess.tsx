export default function OurProcess() {
  const processSteps = [
    {
      title: "Game Film Delivered to You",
      description: "Film from our events (e.g., NLV, Starlight, NextPro) is paid for by 2Way and delivered directly to players' and parents' emails.",
      icon: "📧"
    },
    {
      title: "Cinematic Field-Level Coverage",
      description: "Our full-time media staff covers the majority of games using professional cinematic cameras at field level.",
      icon: "🎥"
    },
    {
      title: "One-Time Cost for All Film",
      description: "A single payment covers all of your game film and your professionally edited recruiting highlight reel. Just fill out the order form and you're done!",
      icon: "💰"
    },
    {
      title: "Expertly Built by Jacob Webb",
      description: "Each highlight reel is created by our full-time media director and former Division 1 LSM at the University at Albany, Jacob Webb.",
      icon: "👨‍💼"
    },
    {
      title: "Coach-Reviewed for Maximum Impact",
      description: "Every video is reviewed by our coaching staff, with recommended changes or additions made until you're showing the absolute best version of yourself.",
      icon: "✅"
    },
    {
      title: "Social Media Collaboration",
      description: "Every player receives a spotlight reel posted to the 2Way accounts—a 30-second teaser preview of their highlight. Players can collaborate on this post through their own social media accounts, driving viewers directly to their full recruiting highlight.",
      icon: "📱"
    }
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          {/* 2Way Logo */}
          <div className="mb-6">
            <img 
              src="/2way.png" 
              alt="2Way Lacrosse" 
              className="h-12 md:h-16 mx-auto"
            />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Process
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We make the recruiting highlight process simple, professional, and designed to help you stand out to college coaches. Here's how it works:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="w-16 h-1 bg-primary-500 mx-auto rounded-full"></div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                {step.title}
              </h3>
              
              <p className="text-gray-700 leading-relaxed text-center">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
} 