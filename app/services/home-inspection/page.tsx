import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { WhatWeCheck } from '@/components/what-we-check'
import { InspectionTools } from '@/components/inspection-tools'
import { ContactCTA } from '@/components/contact-cta'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home Inspection Services in Pune | SK Quality Home Inspection',
  description: 'Professional home inspection services for new and resale homes in Pune. Understand your property condition before purchase or possession.',
}

export default function HomeInspectionPage() {
  const types = [
    {
      title: 'New Home Inspection',
      description: 'Comprehensive inspection of newly constructed properties before possession.',
    },
    {
      title: 'Resale Home Inspection',
      description: 'Detailed assessment of pre-owned properties to identify condition and potential issues.',
    },
    {
      title: 'Pre-Possession Inspection',
      description: 'Inspection at builder handover stage to identify and document defects.',
    },
    {
      title: 'Pre-Interior Inspection',
      description: 'Assessment before starting interior design and renovation work.',
    },
    {
      title: 'Property Condition Assessment',
      description: 'Technical evaluation for property maintenance and investment decisions.',
    },
  ]

  const segments = [
    'First-time home buyers',
    'Resale property buyers',
    'Property investors',
    'NRI property owners',
    'Homeowners planning renovations',
    'Homeowners preparing for interiors',
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
                Professional Home Inspection Services
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl">
                Understand your property&apos;s condition before you make an important decision.
              </p>
            </div>
          </div>
        </section>

        {/* What is Home Inspection */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-brand-charcoal mb-6">What is Home Inspection?</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Home inspection is a systematic visual and technical evaluation of accessible areas of a property to identify visible defects, quality concerns, and potential issues.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our comprehensive inspection covers all major areas of your property including structural elements, flooring, plumbing, electrical systems, doors, windows, and more. We provide a detailed report with observations and recommendations to help you make informed decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Inspection Types */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-12 text-center">Types of Inspections</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {types.map((type, index) => (
                <div key={index} className="bg-white rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all">
                  <h3 className="font-semibold text-lg text-brand-charcoal mb-3">{type.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{type.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Check */}
        <WhatWeCheck />

        {/* Tools */}
        <InspectionTools />

        {/* Who Should Book */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-12 text-center">
              Who Should Book a Home Inspection?
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {segments.map((segment, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-gray-700">{segment}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-12 text-center">Inspection Process</h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-4">
                {[
                  { step: 1, title: 'Contact Us', desc: 'Reach out via phone, email, or WhatsApp' },
                  { step: 2, title: 'Schedule', desc: 'Choose your preferred inspection date' },
                  { step: 3, title: 'Inspection', desc: 'Our inspector visits and conducts thorough assessment' },
                  { step: 4, title: 'Documentation', desc: 'Issues are photographed and documented' },
                  { step: 5, title: 'Report', desc: 'Detailed report with observations and recommendations' },
                  { step: 6, title: 'Action', desc: 'Use findings to make informed decisions' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div className="pt-1">
                      <h3 className="font-semibold text-brand-charcoal">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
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
