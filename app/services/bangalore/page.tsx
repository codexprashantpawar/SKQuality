import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home Inspection in Bangalore | Pre-Possession & Snagging Services',
  description: 'Professional home inspection services in Bangalore. Pre-possession inspections with advanced thermal imaging and RERA compliance.',
}

export default function BangaloreServicePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-b from-primary/10 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal">
                Home Inspection in <span className="text-primary">Bangalore</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Professional inspection services for IT professionals and homebuyers across Bangalore's premium residential projects.
              </p>
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-3">
                  Book Inspection Today
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Our Inspection Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'Pre-Possession Inspection', description: 'Complete inspection before taking possession of your new flat.' },
                { title: 'Snagging & De-snagging', description: 'Identify and track all defects until rectified by the builder.' },
                { title: 'Thermal Imaging', description: 'Advanced thermal analysis for hidden dampness and electrical issues.' },
                { title: 'RERA Compliance', description: 'Reports compliant with RERA regulations and builder requirements.' },
              ].map((service, i) => (
                <div key={i} className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/20 animate-fade-in-up hover-lift">
                  <h3 className="text-lg font-bold text-brand-charcoal mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal">Why Choose SK Quality for Bangalore?</h2>
            <p className="text-lg text-gray-600">Expert engineers serving all major Bangalore residential zones with RERA-compliant inspections.</p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-3">
                Schedule Your Inspection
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
