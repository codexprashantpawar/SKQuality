import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { ContactCTA } from '@/components/contact-cta'
import { FAQSection } from '@/components/faq-section'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ | SK Quality Home Inspection',
  description: 'Frequently asked questions about home inspection services, snagging, de-snagging, and inspection process.',
}

export default function FAQPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl">
              Find answers to common questions about our inspection services.
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <FAQSection />

        {/* Additional Questions CTA */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-2xl font-bold text-brand-charcoal">Didn&apos;t find your answer?</h2>
            <p className="text-lg text-gray-600">
              Feel free to contact us directly for any questions or to discuss your specific inspection needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:09168731765" className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
                Call Now
              </a>
              <a href="https://wa.me/919168731765" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium">
                WhatsApp
              </a>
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
