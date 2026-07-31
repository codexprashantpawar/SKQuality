import Link from 'next/link'
import { Button } from './ui/button'
import { Phone, Mail } from 'lucide-react'

export function ContactCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Ready to Inspect With Confidence?
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Get a professional inspection of your property and make your next decision with better information.
            </p>
            <div className="pt-4 space-y-3">
              <p className="font-semibold text-lg">Akash Pawale</p>
              <p className="text-primary-foreground/80">BE Civil (Structure Quality & Thermography Consultant)</p>
            </div>
          </div>

          {/* Right CTAs */}
          <div className="space-y-4">
            <Link href="/contact" className="block">
              <Button size="lg" className="w-full bg-white text-primary hover:bg-gray-100">
                Book an Inspection
              </Button>
            </Link>
            <a href="tel:09168731765" className="block">
              <Button size="lg" variant="outline" className="w-full border-white text-white hover:bg-white/10">
                <Phone size={20} className="mr-2" />
                Call 09168731765
              </Button>
            </a>
            <a href="mailto:skhomeinspection4900@gmail.com" className="block">
              <Button size="lg" variant="outline" className="w-full border-white text-white hover:bg-white/10">
                <Mail size={20} className="mr-2" />
                Email Us
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
