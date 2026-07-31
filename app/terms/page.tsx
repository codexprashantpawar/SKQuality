import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions | SK Quality Home Inspection',
  description: 'Terms and conditions for SK Quality Home Inspection services.',
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
              Terms & Conditions
            </h1>
            <p className="text-xl text-gray-600 mt-4">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  By using this website and requesting inspection services from SK Quality Home Inspection, you agree to these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">2. Inspection Services</h2>
                <p className="text-gray-600 leading-relaxed mb-3">Our inspection services include:</p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Visual inspection of accessible areas</li>
                  <li>Technical assessment using professional tools</li>
                  <li>Documentation of observations</li>
                  <li>Provision of inspection reports</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">3. Inspection Scope</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our inspection covers visible and accessible areas of the property. Inspection scope may be limited by property condition, access restrictions, and availability of utilities. We inspect accessible areas only and do not open sealed cavities or perform destructive testing.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">4. Limitations</h2>
                <p className="text-gray-600 leading-relaxed mb-3">Please note:</p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Inspections are visual only and do not include specialized testing</li>
                  <li>We do not perform invasive testing or open structural cavities</li>
                  <li>Hidden defects may not be apparent during inspection</li>
                  <li>Environmental hazards require specialized testing not included in standard inspection</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">5. Booking & Payment</h2>
                <p className="text-gray-600 leading-relaxed mb-3">
                  Inspection bookings are confirmed upon receipt of request and completion of necessary details. Inspection fees and payment terms will be communicated at the time of booking.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">6. Cancellation</h2>
                <p className="text-gray-600 leading-relaxed">
                  Cancellations should be notified with reasonable notice. Please contact us directly to discuss cancellation policies and any applicable charges.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">7. Property Access</h2>
                <p className="text-gray-600 leading-relaxed">
                  You are responsible for ensuring that our inspector has safe and legal access to the property at the scheduled time. Access arrangements should be coordinated with the builder, seller, or property society as applicable.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">8. Liability Limitations</h2>
                <p className="text-gray-600 leading-relaxed">
                  While we strive to provide thorough inspections, our liability for any errors or omissions is limited. Inspections are assessments at a point in time and do not guarantee the absence of defects.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">9. Report Confidentiality</h2>
                <p className="text-gray-600 leading-relaxed">
                  Inspection reports are prepared for the client&apos;s personal use. Reports should not be reproduced, distributed, or shared without our explicit permission.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">10. Modifications to Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to modify these Terms & Conditions at any time. Changes will be effective upon posting on this page.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">11. Contact Us</h2>
                <p className="text-gray-600 leading-relaxed">
                  For questions about these Terms & Conditions, please contact us:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-border">
                  <p className="font-semibold text-brand-charcoal">SK Quality Home Inspection</p>
                  <p className="text-gray-600">Phone: <a href="tel:09168731765" className="text-primary hover:underline">09168731765</a></p>
                  <p className="text-gray-600">Email: <a href="mailto:skhomeinspection4900@gmail.com" className="text-primary hover:underline">skhomeinspection4900@gmail.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
