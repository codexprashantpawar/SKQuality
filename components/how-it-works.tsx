import Link from 'next/link'
import { Button } from './ui/button'
import { ArrowRight } from 'lucide-react'

export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Book Your Inspection',
      description: 'Contact us by phone, email, or WhatsApp.',
    },
    {
      number: '2',
      title: 'Property Inspection',
      description: 'Our inspector visits the property and checks relevant areas using professional tools.',
    },
    {
      number: '3',
      title: 'Inspection Report',
      description: 'Receive documented observations and identified issues.',
    },
    {
      number: '4',
      title: 'Take Informed Action',
      description: 'Use the findings to discuss corrections, repairs, or decisions with the relevant parties.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            How Our Inspection Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A simple 4-step process to help you understand your property.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div className="bg-white rounded-lg p-6 border border-border space-y-4 h-full hover:border-primary hover:shadow-lg transition-all">
                {/* Step Number */}
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-brand-charcoal">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Arrow (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                  <ArrowRight className="text-primary" size={24} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
              Book Your Inspection
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
