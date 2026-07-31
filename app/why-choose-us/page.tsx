import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { WhyChooseUs } from '@/components/why-choose-us'
import { ContactCTA } from '@/components/contact-cta'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Why Choose SK Quality Home Inspection | Professional & Trusted',
  description: 'Discover what makes SK Quality Home Inspection the trusted choice for professional home inspections in Pune.',
}

export default function WhyChoosePage() {
  const commitments = [
    {
      icon: '👥',
      title: 'Professional Team',
      description: 'Led by Akash Pawale, BE Civil (Structure Quality & Thermography Consultant), with deep expertise in property assessment and thermal imaging.',
    },
    {
      icon: '🎯',
      title: 'Systematic Approach',
      description: 'Comprehensive, methodical inspection covering all critical areas of your property.',
    },
    {
      icon: '🛠️',
      title: 'Professional Equipment',
      description: 'Investment in specialized tools including thermal cameras, measuring instruments, and diagnostic equipment.',
    },
    {
      icon: '📊',
      title: 'Detailed Documentation',
      description: 'Thorough reporting with photos, observations, and clear recommendations for action.',
    },
    {
      icon: '🤝',
      title: 'Independent Perspective',
      description: 'Unbiased assessment that prioritizes your interests and helps you make better decisions.',
    },
    {
      icon: '💡',
      title: 'Peace of Mind',
      description: 'Confidence in understanding your property before major financial and life decisions.',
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
              Why Choose SK Quality Home Inspection?
            </h1>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl">
              Professional expertise combined with honest reporting to help you make confident property decisions.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {commitments.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-semibold text-brand-charcoal mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal">Our Commitment</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              To provide a professional, systematic, and honest inspection experience that helps customers make informed property decisions.
            </p>
            <div className="pt-8 space-y-4 text-lg">
              <p className="text-gray-700">
                <span className="font-semibold">Inspect With Confidence.</span>
              </p>
              <p className="text-gray-600">
                Through Inspection, Honest Report, Peace of Mind.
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
