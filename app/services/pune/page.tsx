import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home Inspection in Pune | Pre-Possession & Pre-Interior Inspection',
  description: 'Professional home inspection services in Pune. Pre-possession & pre-interior flat inspections with thermal imaging. Expert engineers, RERA compliant reports.',
}

export default function PuneServicePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold text-brand-charcoal">
                Home Inspection in <span className="text-primary">Pune</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Professional pre-possession and pre-interior flat inspections for premium residential projects across Pune.
              </p>
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-3">
                  Book Inspection Today
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* What We Inspect */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal text-center mb-12">
              What We Inspect — 200+ Checkpoints
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Civil & Finishing',
                  items: ['Tile hollowness & levelling', 'Plaster, paint & surface finish', 'Cracks, undulations & joints'],
                },
                {
                  title: 'Plumbing & Bathrooms',
                  items: ['Leakage testing & drainage slope', 'Sanitary fittings & CP checks', 'Wet area moisture mapping'],
                },
                {
                  title: 'Electrical Safety',
                  items: ['MCB & distribution checks', 'Earthing & socket polarity', 'Load & hotspot detection (thermal)'],
                },
                {
                  title: 'Doors, Windows & Area',
                  items: ['Alignment, seals & hardware', 'RERA carpet area verification', 'Final handover readiness'],
                },
                {
                  title: 'Dampness & Leakage',
                  items: ['Moisture detection & mapping', 'Water leakage identification', 'Thermal imaging for hidden dampness'],
                },
                {
                  title: 'Flooring & Tiles',
                  items: ['Tile hollowness testing', 'Level & alignment checks', 'Grouting & joint inspection'],
                },
              ].map((section, index) => (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-white to-secondary/5 rounded-xl border border-border animate-fade-in-up hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-xl font-bold text-brand-charcoal mb-4">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Areas We Serve */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal text-center mb-12">
              Areas in Pune We Serve
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  area: 'Hinjewadi',
                  description: 'Phase 1, 2 & 3 including projects by Godrej, Majestique, and Kolte-Patil',
                },
                {
                  area: 'Baner & Balewadi',
                  description: 'Rapidly growing residential belt close to Aundh with new apartment complexes',
                },
                {
                  area: 'Kharadi',
                  description: 'EON IT Park zone and one of Pune\'s busiest possession corridors',
                },
                {
                  area: 'Wakad & Pimpri-Chinchwad',
                  description: 'Western Pune industrial and residential belt including Ravet area',
                },
                {
                  area: 'Hadapsar & Magarpatta',
                  description: 'High-density possession areas near Pune\'s eastern IT parks and Undri',
                },
                {
                  area: 'Viman Nagar & Wagholi',
                  description: 'Premium residential areas with 24-hour report delivery available',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg border border-border hover:border-primary transition-colors animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-lg font-bold text-brand-charcoal mb-2">{item.area}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal text-center mb-12">
              Why Clients Choose SK Quality
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Engineers with 8-12 years experience',
                  description: 'Certified professionals with extensive field expertise in home inspections',
                },
                {
                  title: 'Scientific thermal imaging & moisture testing',
                  description: 'Advanced tools for accurate defect detection and hidden issue identification',
                },
                {
                  title: 'RERA-ready, photo-marked snag reports',
                  description: 'Comprehensive documentation accepted by developers and RERA compliant',
                },
                {
                  title: 'Priority re-inspection after rectification',
                  description: 'Ensure all defects are properly addressed before final possession',
                },
                {
                  title: 'Fast turnaround — 24 hour report delivery',
                  description: 'Detailed PDF report within 24 hours without compromising quality',
                },
                {
                  title: 'Inspector App + AI-backed Reporting',
                  description: 'Field inspectors use dedicated app for accurate, structured snag reports',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/20 animate-fade-in-up hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-lg font-bold text-brand-charcoal mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pre-Inspection Requirements */}
        <section className="py-16 md:py-24 bg-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal text-center mb-12">
              Pre-Inspection Requirements
            </h2>
            <div className="space-y-6">
              {[
                {
                  requirement: 'Flat Cleaning',
                  description: 'The flat should be properly cleaned to allow clear visibility of all surfaces for accurate defect identification.',
                },
                {
                  requirement: 'Electricity Supply',
                  description: 'Electricity must be available and functional to test electrical systems, switches, sockets, and MCB panels.',
                },
                {
                  requirement: 'Plumbing Functionality',
                  description: 'Plumbing system should be functioning with water supply available to test taps, showers, and drainage.',
                },
                {
                  requirement: 'Builder Communication',
                  description: 'Inform builder\'s CRM team about the inspection date and third-party inspection company details.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg border border-border animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-lg font-bold text-brand-charcoal mb-2">{item.requirement}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: 'What does the inspection report include?',
                  a: 'Photo-marked defects, severity classification, exact defect locations, and category-wise grouping of all observations.',
                },
                {
                  q: 'Will the builder accept the snag report?',
                  a: 'Yes — well-structured technical reports are accepted by developers. Under RERA, builders are obligated to rectify defects within 5 years of possession.',
                },
                {
                  q: 'How long does an inspection take?',
                  a: 'Typically 2-3 hours for a 2BHK. Thermal scanning and additional tests may extend the time slightly.',
                },
                {
                  q: 'Do you provide re-inspection?',
                  a: 'Yes — we provide re-inspection service once the developer completes rectification work.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="font-bold text-brand-charcoal mb-2">{item.q}</h3>
                  <p className="text-gray-600">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready for Defect-Free Possession?</h2>
            <p className="text-lg opacity-90">
              Book your pre-possession home inspection in Pune now and move into confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-3">
                  Book Now
                </Button>
              </Link>
              <a href="tel:09168731765">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 w-full sm:w-auto">
                  Call: 09168731765
                </Button>
              </a>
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
