import Link from 'next/link'
import { Phone, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { Button } from './ui/button'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-white to-gray-50 pt-20 pb-32 md:pt-10 md:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 animate-fade-in-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium text-primary animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-slow"></div>
              <span>Professional Home Inspection</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
                Inspect With <span className="text-primary">Confidence</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary font-semibold">
                Through Inspection, Honest Report, Peace of Mind.
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              Professional home inspection and snagging services for new and resale homes in Pune. Identify defects, understand your property&apos;s condition, and make informed decisions before possession or handover.
            </p>

            {/* Secondary messaging */}
            <p className="text-base text-gray-500 italic animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              "We Check. You Know. You Decide."
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white hover-lift">
                  Book an Inspection
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 hover-lift">
                  Explore Our Services
                </Button>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <a href="tel:09168731765" className="flex items-center gap-3 text-foreground hover:text-primary transition-smooth">
                <Phone className="text-primary" size={20} />
                <span className="font-medium">09168731765</span>
              </a>
              <a href="https://wa.me/919168731765" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foreground hover:text-primary transition-smooth">
                <MessageCircle className="text-primary" size={20} />
                <span className="font-medium">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full min-h-96 lg:min-h-96 rounded-2xl overflow-hidden border border-primary/20 shadow-2xl animate-fade-in-right hover-glow" style={{ animationDelay: '0.3s' }}>
            <Image
              src="/images/home-hero-inspection.jpg"
              alt="Professional home inspection team using thermal imaging equipment to inspect electrical systems"
              fill
              className="object-cover image-hd"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              quality={95}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
