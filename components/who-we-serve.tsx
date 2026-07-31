export function WhoWeServe() {
  const segments = [
    {
      icon: '👥',
      title: 'New Home Buyers',
      description: 'Understand the condition of your new property before taking possession.',
    },
    {
      icon: '🔄',
      title: 'Resale Home Buyers',
      description: 'Make informed decisions before purchasing a pre-owned property.',
    },
    {
      icon: '🏠',
      title: 'Homeowners',
      description: 'Assess your property condition for maintenance or renovation planning.',
    },
    {
      icon: '💼',
      title: 'Property Investors',
      description: 'Evaluate investment properties to understand potential and condition.',
    },
    {
      icon: '✈️',
      title: 'NRI Property Owners',
      description: 'Get professional inspection reports for your overseas property purchases.',
    },
    {
      icon: '🎨',
      title: 'Homeowners Preparing for Interiors',
      description: 'Identify defects before investing in interior design and renovation.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            Who Can Benefit From a Home Inspection?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our services help various types of property owners make better decisions.
          </p>
        </div>

        {/* Segments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {segments.map((segment, index) => (
            <div key={index} className="bg-white rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-4">{segment.icon}</div>
              <h3 className="text-lg font-semibold text-brand-charcoal mb-2">{segment.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{segment.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
