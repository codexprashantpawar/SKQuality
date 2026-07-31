import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { ContactCTA } from '@/components/contact-cta'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Inspection Process | SK Quality Home Inspection',
  description: 'Learn about our step-by-step home inspection process.',
}

export default function ProcessPage() {
  const steps = [
    {
      step: 1,
      title: 'Consultation',
      description: 'Discuss your inspection needs, property details, and schedule.',
    },
    {
      step: 2,
      title: 'Booking',
      description: 'Confirm date and time for the inspection visit.',
    },
    {
      step: 3,
      title: 'Property Visit',
      description: 'Our inspector arrives at the property with professional equipment.',
    },
    {
      step: 4,
      title: 'Inspection',
      description: 'Systematic inspection of all accessible areas using professional tools.',
    },
    {
      step: 5,
      title: 'Documentation',
      description: 'Issues are photographed and detailed observations are recorded.',
    },
    {
      step: 6,
      title: 'Report',
      description: 'Receive comprehensive inspection report with findings and recommendations.',
    },
    {
      step: 7,
      title: 'Discussion',
      description: 'Rectification discussion with builder, seller, or relevant parties.',
    },
    {
      step: 8,
      title: 'Re-inspection',
      description: 'De-snagging or follow-up inspection where applicable.',
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
              Our Inspection Process
            </h1>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl">
              A comprehensive 8-step process to thoroughly assess your property.
            </p>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {steps.map((item, index) => (
                <div key={item.step} className="flex gap-6 md:gap-8">
                  {/* Timeline Line */}
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                      {item.step}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-1 h-24 bg-gradient-to-b from-primary to-gray-200 mt-2"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-8 pt-2">
                    <h3 className="text-2xl font-bold text-brand-charcoal mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed max-w-xl">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <ContactCTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
