export function WhyChooseUs() {
  const benefits = [
    {
      icon: '👨‍🔧',
      title: 'Professional Expertise',
      description: 'Led by Akash Pawale, BE Civil (Structure Quality & Thermography Consultant).',
    },
    {
      icon: '🔍',
      title: 'Detailed Inspection',
      description: 'A systematic approach to identifying visible defects and quality concerns.',
    },
    {
      icon: '🛠️',
      title: 'Specialized Equipment',
      description: 'Use of professional inspection and measurement tools.',
    },
    {
      icon: '📄',
      title: 'Clear Reporting',
      description: 'Easy-to-understand observations and documentation.',
    },
    {
      icon: '✓',
      title: 'Independent Perspective',
      description: 'An independent inspection helps homeowners make better-informed decisions.',
    },
    {
      icon: '🎯',
      title: 'Peace of Mind',
      description: 'Know more about your property before taking possession or making a purchase.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            Why Choose SK Quality Home Inspection?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We combine professional expertise with honest reporting to help you make confident property decisions.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-white to-gray-50 border border-border rounded-xl p-8 hover:shadow-xl hover:border-primary transition-all text-center space-y-4 animate-fade-in-up hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full text-4xl animate-bounce-in">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-charcoal">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              <div className="pt-2">
                <div className="w-8 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
