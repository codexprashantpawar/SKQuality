'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What is a home inspection?',
      answer: 'A home inspection is a systematic visual and technical evaluation of accessible areas of a property to identify visible defects, quality concerns, and potential issues.',
    },
    {
      question: 'Why should I get my new home inspected?',
      answer: 'A new home inspection helps identify construction defects, quality issues, and potential problems before you take possession. This allows you to discuss corrections with the builder.',
    },
    {
      question: 'Do you inspect resale homes?',
      answer: 'Yes, we provide comprehensive resale home inspection services to help buyers understand the property condition before making a purchase decision.',
    },
    {
      question: 'What is snagging?',
      answer: 'Snagging is the process of identifying defects, incomplete work, and quality issues in a new property before or after handover. These are documented for rectification by the builder.',
    },
    {
      question: 'What is de-snagging?',
      answer: 'De-snagging is a re-inspection process to verify whether previously identified defects have been properly corrected by the builder.',
    },
    {
      question: 'What equipment do you use?',
      answer: 'We use professional tools including thermal cameras, laser measuring tapes, laser inclinometers, hollow drum sticks, and socket testers for accurate inspection.',
    },
    {
      question: 'How long does a home inspection take?',
      answer: 'A typical home inspection takes 2-3 hours depending on the property size, condition, and accessibility of areas.',
    },
    {
      question: 'What will I receive after the inspection?',
      answer: 'You will receive a detailed inspection report with documented observations, identified issues with photos, and recommendations.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our inspection services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden hover:border-primary transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <h3 className="font-semibold text-left text-brand-charcoal">{faq.question}</h3>
                <ChevronDown
                  size={20}
                  className={`text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-white border-t border-border">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
