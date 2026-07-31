'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function InspectionTools() {
  const [activeIndex, setActiveIndex] = useState(0)

  const tools = [
    {
      name: 'Thermal Camera',
      description: 'For identifying temperature variations and supporting detection of potential moisture or hidden issues.',
      image: '/images/TermalCamera.jpeg',
      },
    {
      name: 'Laser Measuring Tape',
      description: 'For accurate distance and dimension measurements.',
      icon: '📏',
    },
    {
      name: 'Laser Inclinometer',
      description: 'For checking slopes, levels, and alignment.',
      icon: '📐',
    },
    {
      name: 'Hollow Drum Stick',
      description: 'For identifying potential hollow tiles and flooring-related defects.',
       image: '/images/HollowDruStick.jpeg',
    },
    {
      name: 'Socket Tester',
      description: 'For basic socket and electrical polarity checks.',
      icon: '⚡',
    },
  ]

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % tools.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + tools.length) % tools.length)
  }

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 md:mb-16 items-center">
          <div className="animate-fade-in-left space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4 leading-tight">
              Professional Tools for <span className="text-primary">Better Inspection</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We use specialized equipment to ensure comprehensive and accurate property assessment. Our inspectors are trained on the latest inspection technology to provide detailed and reliable findings.
            </p>
            <div className="flex items-center gap-2 pt-4">
              <div className="w-1 h-8 bg-primary rounded-full"></div>
              <p className="text-sm font-semibold text-primary">Certified Professional Grade Equipment</p>
            </div>
          </div>
          <div className="relative h-72 md:h-96 rounded-xl overflow-hidden border border-primary/20 shadow-2xl animate-float hover-glow">
            <Image
              src="/images/tools-showcase-hd.png"
              alt="Inspector using professional inspection tools including thermal camera and measuring device"
              fill
              className="object-cover image-hd"
              quality={90}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-1 md:grid-cols-5 gap-6">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border border-border hover:border-primary hover:shadow-xl transition-all text-center space-y-4 animate-fade-in-up hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
            <div className="w-14 h-14 mx-auto relative animate-bounce-in">
                {tool.image ? (
                  <Image src={tool.image} alt={tool.name} fill className="object-contain" />
                ) : (
                  <span className="text-5xl">{tool.icon}</span>
                )}
              </div>
              <h3 className="font-semibold text-brand-charcoal">{tool.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{tool.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Tool Card */}
            <div className="bg-white rounded-lg p-8 border border-border space-y-6 text-center">
          <div className="w-20 h-20 mx-auto relative">
                {tools[activeIndex].image ? (
                  <Image src={tools[activeIndex].image} alt={tools[activeIndex].name} fill className="object-contain" />
                ) : (
                  <span className="text-6xl">{tools[activeIndex].icon}</span>
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-brand-charcoal">{tools[activeIndex].name}</h3>
                <p className="text-gray-600 leading-relaxed">{tools[activeIndex].description}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prevSlide}
                className="p-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Indicators */}
              <div className="flex gap-2">
                {tools.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === activeIndex ? 'bg-primary w-6' : 'bg-border'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Tool Counter */}
            <p className="text-center text-sm text-gray-500 mt-4">
              Tool {activeIndex + 1} of {tools.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
