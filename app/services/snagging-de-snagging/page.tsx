import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { ContactCTA } from '@/components/contact-cta'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Snagging & De-snagging Services in Pune | SK Quality Home Inspection',
  description: 'Professional snagging and de-snagging services in Pune. Identify defects before handover and verify rectifications.',
}

export default function SnagginPage() {
  const checks = [
    'Civil & structural defects',
    'Flooring and tile issues',
    'Paint and finishing problems',
    'Plumbing defects',
    'Electrical issues',
    'Door and window problems',
    'Fixture concerns',
    'Overall finishing quality',
  ]

  const process = [
    {
      number: '1',
      title: 'Initial Inspection',
      description: 'Comprehensive inspection of the property to identify all visible defects and quality issues.',
    },
    {
      number: '2',
      title: 'Document Defects',
      description: 'Detailed documentation with photos of all identified snagging items.',
    },
    {
      number: '3',
      title: 'Share Findings',
      description: 'Provide detailed report to property owner and builder for rectification discussion.',
    },
    {
      number: '4',
      title: 'Rectification',
      description: 'Builder addresses identified issues based on inspection report.',
    },
    {
      number: '5',
      title: 'De-snagging Inspection',
      description: 'Re-inspection to verify that reported defects have been properly rectified.',
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-accent/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
                Snagging & De-snagging Services
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl">
                Identify defects before handover and verify whether reported issues have been addressed.
              </p>
            </div>
          </div>
        </section>

        {/* What is Snagging */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-brand-charcoal mb-6">What Is Snagging?</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-4">
                  Snagging is the process of identifying defects, incomplete work, and quality issues in a new property before or after handover.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  These issues, commonly called &apos;snags,&apos; are documented in detail with photographs and descriptions, and the list is shared with the builder for rectification before you take possession.
                </p>
              </div>
              <div className="relative h-96 bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 overflow-hidden flex items-center justify-center">
                <div className="text-6xl">🔍</div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Snagging Matters */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-12 text-center">Why Snagging Matters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="text-4xl">💰</div>
                <h3 className="font-semibold text-brand-charcoal">Protect Your Investment</h3>
                <p className="text-gray-600">Identify issues early to avoid costly repairs after possession.</p>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl">📋</div>
                <h3 className="font-semibold text-brand-charcoal">Documentation</h3>
                <p className="text-gray-600">Create an official record of defects for builder accountability.</p>
              </div>
              <div className="text-center space-y-3">
                <div className="text-4xl">✓</div>
                <h3 className="font-semibold text-brand-charcoal">Quality Assurance</h3>
                <p className="text-gray-600">Ensure the property meets quality standards before taking possession.</p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Check */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-12 text-center">What We Check</h2>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {checks.map((check, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <span className="text-accent font-bold text-lg">✓</span>
                    <span className="text-gray-700 text-sm">{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* De-snagging Process */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-12 text-center">Our Snagging Process</h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {process.map((item, index) => (
                  <div key={index} className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold text-lg">
                      {item.number}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-xl font-semibold text-brand-charcoal">{item.title}</h3>
                      <p className="text-gray-600 mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What is De-snagging */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-brand-charcoal mb-6">What Is De-snagging?</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                De-snagging is a follow-up inspection after the builder has attempted to rectify the identified defects.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Our inspector verifies whether the previously reported issues have been properly corrected and checks for any new issues that may have arisen during the rectification process.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                This ensures that the property meets quality standards before you take final possession.
              </p>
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
