'use client'

import { Zap, Droplet, Brush } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function InspectionRequirements() {
  const requirements = [
    {
      icon: Brush,
      title: 'Flat Cleaning',
      description: 'The flat should be properly cleaned to allow clear visibility of all surfaces, floors, and fixtures for accurate defect identification.'
    },
    {
      icon: Zap,
      title: 'Electricity Supply',
      description: 'Electricity supply must be available and functional to test electrical systems, switches, sockets, MCB panels, and appliances.'
    },
    {
      icon: Droplet,
      title: 'Plumbing Functionality',
      description: 'The plumbing system should be functioning with water supply available to test taps, showers, drainage, and identify any leakage issues.'
    }
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-charcoal mb-4">
            What We Need for Your Inspection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Prepare your property with these essential requirements to ensure a thorough and accurate inspection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {requirements.map((req, index) => {
            const IconComponent = req.icon
            return (
              <div key={index} className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-all">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal text-center mb-3">
                  {req.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {req.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/prepare-inspection">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              View All Prerequisites
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
