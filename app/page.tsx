import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { TrustSection } from '@/components/trust-section'
import { ServicesSection } from '@/components/services-section'
import { InspectionShowcase } from '@/components/inspection-showcase'
import { WhatWeCheck } from '@/components/what-we-check'
import { InspectionTools } from '@/components/inspection-tools'
import { WhyChooseUs } from '@/components/why-choose-us'
import { PortfolioPreview } from '@/components/portfolio-preview'
import { InspectionRequirements } from '@/components/inspection-requirements'
import { HowItWorks } from '@/components/how-it-works'
import { WhoWeServe } from '@/components/who-we-serve'
import { PrepareChecklist } from '@/components/prepare-checklist'
import { FAQSection } from '@/components/faq-section'
import { ContactCTA } from '@/components/contact-cta'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home Inspection in Pune | SK Quality Home Inspection',
  description: 'Professional home inspection, snagging and de-snagging services in Pune. Inspect your new or resale home with professional tools and make informed property decisions.',
  keywords: [
    'home inspection pune',
    'home inspection services',
    'new home inspection',
    'resale home inspection',
    'snagging services',
    'de-snagging services',
  ],
  openGraph: {
    title: 'Home Inspection in Pune | SK Quality Home Inspection',
    description: 'Professional home inspection services for new and resale homes in Pune.',
    type: 'website',
    url: 'https://skqualityhomeinspection.com',
  },
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustSection />
        <ServicesSection />
        <InspectionShowcase />
        <WhatWeCheck />
        <InspectionTools />
        <WhyChooseUs />
        <PortfolioPreview />
        <InspectionRequirements />
        <HowItWorks />
        <WhoWeServe />
        <PrepareChecklist />
        <FAQSection />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingActions />
      <FAQChatbot />
    </>
  )
}
