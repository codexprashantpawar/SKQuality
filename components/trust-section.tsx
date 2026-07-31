import { CheckCircle2 } from 'lucide-react'

export function TrustSection() {
  const benefits = [
    {
      icon: '🔍',
      title: 'Detailed Inspection',
      description: 'Thorough visual and technical inspection of key areas.',
    },
    {
      icon: '🛠️',
      title: 'Professional Equipment',
      description: 'Inspection supported by specialized tools and measurement equipment.',
    },
    {
      icon: '📋',
      title: 'Honest Reporting',
      description: 'Clear reporting of observations and identified defects.',
    },
    {
      icon: '✓',
      title: 'Informed Decisions',
      description: 'Helping homebuyers understand property condition before making decisions.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="text-5xl">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-brand-charcoal">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
