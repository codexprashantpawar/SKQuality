import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import { ContactForm } from '@/components/contact-form'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact SK Quality Home Inspection | Book an Inspection',
  description: 'Get in touch with SK Quality Home Inspection. Contact us via phone, email, or WhatsApp to book your inspection.',
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '09168731765',
      href: 'tel:09168731765',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'skhomeinspection4900@gmail.com',
      href: 'mailto:skhomeinspection4900@gmail.com',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Message Us',
      href: 'https://wa.me/919168731765',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pune, Maharashtra, India',
      href: '#',
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
              Contact SK Quality Home Inspection
            </h1>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl">
              Ready to book your inspection? Get in touch with us today.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="bg-white rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all text-center"
                  >
                    <IconComponent className="w-8 h-8 text-primary mx-auto mb-4" />
                    <p className="text-sm font-medium text-gray-600 mb-1">{info.label}</p>
                    <p className="text-lg font-semibold text-brand-charcoal break-all">{info.value}</p>
                  </a>
                )
              })}
            </div>

            {/* Profile */}
            <div className="bg-white rounded-lg p-8 border border-border text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-3xl">
                👨‍🔧
              </div>
              <h3 className="text-xl font-bold text-brand-charcoal">Akash Pawale</h3>
              <p className="text-primary font-semibold">BE Civil (Structure Quality & Thermography Consultan)</p>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ContactForm />
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-charcoal mb-6 text-center">Response Time</h2>
            <div className="bg-white rounded-lg p-8 border border-border text-center">
              <p className="text-lg text-gray-600 leading-relaxed">
                We aim to respond to all inspection requests within 24 hours. For urgent or same-day requests, please call us directly at <a href="tel:09168731765" className="text-primary font-semibold hover:underline">09168731765</a>.
              </p>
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
