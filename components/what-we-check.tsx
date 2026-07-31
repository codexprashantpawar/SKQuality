export function WhatWeCheck() {
  const categories = [
    {
      icon: '🏗️',
      title: 'Civil & Structural Elements',
      items: ['Visible cracks', 'Surface defects', 'Plaster quality', 'Wall alignment', 'Visible construction concerns'],
    },
    {
      icon: '🔲',
      title: 'Flooring & Tiles',
      items: ['Tile hollowness', 'Level and alignment', 'Grouting', 'Joint finishing', 'Tile damage'],
    },
    {
      icon: '🚿',
      title: 'Plumbing & Bathrooms',
      items: ['Leakage observations', 'Water flow', 'Drainage', 'Sanitary fittings', 'Bathroom fixtures'],
    },
    {
      icon: '⚡',
      title: 'Electrical Systems',
      items: ['Switches', 'Sockets', 'MCB / distribution board', 'Basic electrical observations', 'Earthing-related visible checks'],
    },
    {
      icon: '🚪',
      title: 'Doors & Windows',
      items: ['Alignment', 'Opening and closing', 'Hardware', 'Seals', 'Visible finishing defects'],
    },
    {
      icon: '💧',
      title: 'Dampness & Moisture',
      items: ['Moisture observations', 'Dampness indicators', 'Potential leakage areas', 'Thermal imaging where applicable'],
    },
    {
      icon: '🎨',
      title: 'Walls, Paint & Finishing',
      items: ['Paint defects', 'Surface finish', 'Cracks', 'Uneven surfaces', 'Visible workmanship issues'],
    },
    {
      icon: '📐',
      title: 'Area & Handover Readiness',
      items: ['Room measurements', 'Visible area-related observations', 'Fixtures', 'Final readiness observations'],
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            What We Check
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our inspection covers critical areas of your property to help identify defects and quality concerns.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 border border-border hover:border-primary hover:shadow-md transition-all">
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-brand-charcoal mb-3 text-sm">{category.title}</h3>
              <ul className="space-y-2">
                {category.items.map((item, idx) => (
                  <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                    <span className="text-primary font-bold flex-shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
