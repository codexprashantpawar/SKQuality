import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About SK Quality Home Inspection | Professional Expertise',
  description: 'Learn about SK Quality Home Inspection - professional home inspection services led by Akash Pawale, BE Civil ((Structure Quality & Thermography Consultan).',
}

export default function AboutPage() {
  const values = [
    {
      icon: '🎯',
      title: 'Professional Approach',
      description: 'Systematic and thorough inspection methodology backed by technical expertise.',
    },
    {
      icon: '📊',
      title: 'Technical Inspection',
      description: 'Comprehensive evaluation using professional tools and specialized knowledge.',
    },
    {
      icon: '🛠️',
      title: 'Specialized Tools',
      description: 'Investment in professional equipment for accurate and reliable assessments.',
    },
    {
      icon: '📝',
      title: 'Honest Reporting',
      description: 'Clear, detailed documentation of observations and identified issues.',
    },
    {
      icon: '👥',
      title: 'Customer-Focused Service',
      description: 'Dedicated to helping customers understand their property and make informed decisions.',
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
                  About <span className="text-primary">SK Quality</span> Home Inspection
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  We provide professional home inspection and snagging services designed to help homeowners and property buyers better understand the condition and quality of their property.
                </p>
              </div>
              <div className="relative h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 overflow-hidden flex items-center justify-center animate-float hover-glow">
                <div className="text-7xl animate-bounce-in">👨‍💼</div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-12 text-center animate-fade-in-up">
              Our <span className="text-primary">Approach</span>
            </h2>
            <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-white rounded-xl p-6 border-l-4 border-primary hover-lift">
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  With a civil engineering background and specialized thermography knowledge, our approach combines practical inspection experience with professional inspection tools.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border-l-4 border-accent hover-lift">
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  We believe that every property buyer and owner deserves access to reliable, professional inspection services that help them make informed decisions. Our commitment is to provide honest, detailed assessments backed by technical expertise and professional equipment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-12 text-center animate-fade-in-up">
              What We <span className="text-primary">Stand For</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-border hover:shadow-lg hover:border-primary transition-all text-center space-y-3 animate-fade-in-up hover-lift" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full text-4xl animate-bounce-in">{value.icon}</div>
                  <h3 className="font-bold text-brand-charcoal text-lg">{value.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Profile Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 md:p-12 border-2 border-primary text-center space-y-6 animate-bounce-in hover-glow shadow-xl">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-5xl animate-float">
                👨‍🔧
              </div>
              <div>
                <h3 className="text-3xl font-bold text-brand-charcoal">Er. Akash Pawale</h3>
                <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
                  <span className="px-3 py-1 bg-primary text-white rounded-full text-sm font-semibold">BE Civil</span>
                  <span className="px-3 py-1 bg-accent text-white rounded-full text-sm font-semibold">Structure Quality & Thermography Consultant</span>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg font-medium">
                Leading SK Quality Home Inspection with civil engineering expertise and specialized knowledge in thermal imaging and property assessment. Committed to providing professional, honest, and detailed inspection services that help customers make confident property decisions.
              </p>
              <div className="pt-6 border-t border-primary/20 grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary">500+</p>
                  <p className="text-xs text-gray-600">Inspections Done</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">100%</p>
                  <p className="text-xs text-gray-600">Client Satisfaction</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">10+</p>
                  <p className="text-xs text-gray-600">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Learn More?</h2>
            <p className="text-lg text-primary-foreground/90">
              Let us help you understand your property better.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Book an Inspection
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
