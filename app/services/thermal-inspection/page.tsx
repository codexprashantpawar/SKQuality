import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Advanced Thermal Inspection Services | Detect Hidden Defects',
  description: 'Professional thermal imaging inspection services. Detect hidden leakages, dampness, seepage, and electrical hotspots using advanced infrared technology.',
}

export default function ThermalInspectionPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-b from-primary/10 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal">
                Advanced <span className="text-primary">Thermal Inspection</span> Services
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Detect hidden leakages, dampness, seepage, and electrical hotspots using advanced infrared thermal imaging technology.
              </p>
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-3">
                  Book Thermal Inspection
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Thermal Imaging Detects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Hidden Leakages',
                  description: 'Detect water leaks behind walls and ceilings before they cause major damage.',
                },
                {
                  title: 'Dampness & Seepage',
                  description: 'Identify moisture infiltration and dampness in walls, causing structural issues.',
                },
                {
                  title: 'Electrical Hotspots',
                  description: 'Locate dangerous electrical overheating in MCB panels, wiring, and connections.',
                },
                {
                  title: 'Thermal Patterns',
                  description: 'Analyze temperature differences to identify insulation issues and energy loss.',
                },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/20 animate-fade-in-up hover-lift">
                  <h3 className="text-lg font-bold text-brand-charcoal mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Why Thermal Imaging Matters</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Early Detection Saves Money',
                  description: 'Catching issues early can save ₹50,000 to ₹1,00,000+ in repairs and damage mitigation.',
                },
                {
                  title: 'Non-Destructive Testing',
                  description: 'Identify problems without breaking walls or damaging property finishes.',
                },
                {
                  title: 'Comprehensive Documentation',
                  description: 'Get thermal images and detailed reports showing exact locations of all anomalies.',
                },
                {
                  title: 'Professional Expertise',
                  description: 'Our engineers interpret thermal data accurately and provide actionable recommendations.',
                },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white rounded-lg border border-border animate-fade-in-up">
                  <h3 className="text-lg font-bold text-brand-charcoal mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal">Our Technology</h2>
            <p className="text-lg text-gray-600">
              We use professional-grade infrared thermal cameras and AI-enabled reporting to provide accurate, detailed thermal inspection analysis.
            </p>
            <div className="p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
              <p className="text-2xl font-bold text-brand-charcoal">Save ₹50,000 - ₹1,00,000+</p>
              <p className="text-gray-600 mt-2">By catching hidden defects early with professional thermal imaging</p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Protect Your Investment</h2>
            <p className="text-lg opacity-90">
              Book a thermal inspection today and get detailed insights about hidden defects in your property.
            </p>
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-3">
                Schedule Thermal Inspection
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
      <FAQChatbot />
    </>
  )
}
