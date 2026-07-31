import Link from 'next/link'
import Image from 'next/image'
import { Button } from './ui/button'
import { ArrowRight } from 'lucide-react'

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional inspection solutions for confident property decisions.
          </p>
        </div>

       {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Home Inspection */}
          <div className="bg-white rounded-xl border border-border shadow-md hover:shadow-lg transition-shadow overflow-hidden group animate-fade-in-left hover-lift" style={{ animationDelay: '0.2s' }}>
            <div className="aspect-[4/3] relative overflow-hidden bg-gray-100">
              <Image
                src="/images/service-inspection-hd.png"
                alt="Professional home inspector examining electrical panel in modern apartment"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-500 image-hd"
                quality={90}
              />
            </div>
            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-brand-charcoal mb-3">
                  Home Inspection Services
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Professional inspection services for new and resale homes to help identify visible and potential issues before possession, purchase, or renovation.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-sm text-brand-charcoal">Includes:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>New Home Inspection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>Resale Home Inspection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>Pre-Possession Inspection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>Property Condition Assessment</span>
                  </li>
                </ul>
              </div>
              <Link href="/services/home-inspection">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white group">
                  <span>Explore Home Inspection</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Snagging Services */}
          <div className="bg-white rounded-xl border border-border shadow-md hover:shadow-lg transition-shadow overflow-hidden group animate-fade-in-right hover-lift" style={{ animationDelay: '0.2s' }}>
            <div className="aspect-[4/3] relative overflow-hidden bg-gray-100">
              <Image
                src="/images/snagging-service-hd.png"
                alt="Inspector performing detailed wall inspection with homeowners observing"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-500 image-hd"
                quality={90}
              />
            </div>
            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-brand-charcoal mb-3">
                  Snagging / De-snagging Services
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Identify construction, finishing, plumbing, electrical, and quality-related defects and help verify whether reported issues have been addressed.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-sm text-brand-charcoal">Includes:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>Snag Identification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>Defect Documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>Photo-Based Observations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>Rectification Verification</span>
                  </li>
                </ul>
              </div>
              <Link href="/services/snagging-de-snagging">
                <Button className="w-full bg-accent hover:bg-accent/90 text-white group">
                  <span>Explore Snagging Services</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
