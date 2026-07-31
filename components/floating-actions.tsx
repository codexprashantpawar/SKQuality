'use client'

import { Phone, MessageCircle } from 'lucide-react'

export function FloatingActions() {
  return (
    <>
      {/* WhatsApp Button - Green */}
      <a
        href="https://wa.me/919168731765"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 z-40 w-14 h-14 rounded-full bg-green-500 text-white shadow-2xl hover:shadow-3xl hover:scale-125 transition-all flex items-center justify-center group animate-pulse-slow"
        style={{ bottom: '120px' }}
        title="WhatsApp us"
      >
        <MessageCircle size={26} />
        <span className="absolute right-full mr-4 bg-brand-charcoal text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          WhatsApp
        </span>
      </a>

      {/* Phone Button - Teal */}
      <a
        href="tel:09168731765"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-primary text-white shadow-2xl hover:shadow-3xl hover:scale-125 transition-all flex items-center justify-center group hover-glow"
        title="Call us"
      >
        <Phone size={26} />
        <span className="absolute right-full mr-4 bg-brand-charcoal text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Call Now
        </span>
      </a>
    </>
  )
}
