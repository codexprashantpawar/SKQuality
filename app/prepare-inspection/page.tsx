'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import { AlertCircle, Zap, Droplet, Brush, FileText, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function PrepareInspectionPage() {
  const prerequisites = [
    {
      id: 1,
      icon: Brush,
      title: 'Flat Cleaning',
      description: 'The flat should be properly cleaned to allow clear visibility of all surfaces, floors, and fixtures for accurate defect identification.'
    },
    {
      id: 2,
      icon: Zap,
      title: 'Electricity Supply',
      description: 'Electricity supply must be available and functional to test electrical systems, switches, sockets, MCB panels, and appliances.'
    },
    {
      id: 3,
      icon: Droplet,
      title: 'Plumbing Functionality',
      description: 'The plumbing system should be functioning with water supply available to test taps, showers, drainage, and identify any leakage issues.'
    },
    {
      id: 4,
      icon: FileText,
      title: 'Documentation Ready',
      description: 'Keep all building documentation, floor plans, specifications, and warranty documents readily available for our inspection team.'
    },
    {
      id: 5,
      icon: Users,
      title: 'Communicating with Builder\'s Team',
      description: 'Ensure builder\'s representative is available during inspection for real-time clarification on construction quality and specifications.'
    },
    {
      id: 6,
      icon: AlertCircle,
      title: 'Access to All Areas',
      description: 'Provide complete access to all areas including terrace, balcony, basement, parking, and common areas for comprehensive inspection.'
    }
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-transparent py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal text-center mb-4">
              Prerequisites Before Inspection
            </h1>
            <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
              Prepare your property for a thorough and professional home inspection. Following these guidelines ensures we can identify all defects and provide you with a comprehensive report.
            </p>
          </div>
        </section>

        {/* Prerequisites Grid */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prerequisites.map((prereq) => {
                const IconComponent = prereq.icon
                return (
                  <div 
                    key={prereq.id}
                    className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-brand-charcoal mb-2">
                          {prereq.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {prereq.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-brand-charcoal mb-4">
              Ready for Your Inspection?
            </h2>
            <p className="text-gray-600 mb-8">
              Follow these prerequisites and we'll conduct a thorough, professional inspection of your property. Our expert team will identify all defects and provide detailed recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  Book an Inspection
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-brand-charcoal text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-border">
                <h3 className="font-bold text-brand-charcoal mb-2">What if my flat isn't perfectly cleaned?</h3>
                <p className="text-gray-600">While we can work with minor dust, cleaning ensures we can clearly see all surfaces and identify defects accurately. We recommend thorough cleaning before our visit.</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-border">
                <h3 className="font-bold text-brand-charcoal mb-2">Is builder representative mandatory?</h3>
                <p className="text-gray-600">While not mandatory, having the builder's team present is highly beneficial for immediate clarification on construction specifications and quality standards.</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-border">
                <h3 className="font-bold text-brand-charcoal mb-2">How long does inspection typically take?</h3>
                <p className="text-gray-600">A comprehensive home inspection typically takes 2-4 hours depending on property size and complexity. Ensure all areas remain accessible during this time.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
      <FAQChatbot />
    </>
  )
}
