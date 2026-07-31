import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | SK Quality Home Inspection',
  description: 'Privacy policy for SK Quality Home Inspection.',
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600 mt-4">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">1. Introduction</h2>
                <p className="text-gray-600 leading-relaxed">
                  SK Quality Home Inspection (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">2. Information We Collect</h2>
                <p className="text-gray-600 leading-relaxed mb-3">We collect information you provide directly, including:</p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Name and contact information (phone, email)</li>
                  <li>Property location and details</li>
                  <li>Service preferences and inspection dates</li>
                  <li>Any additional information in contact forms or messages</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">3. How We Use Your Information</h2>
                <p className="text-gray-600 leading-relaxed mb-3">We use collected information for:</p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Processing and scheduling inspection requests</li>
                  <li>Communicating about inspection services</li>
                  <li>Sending inspection reports and updates</li>
                  <li>Responding to inquiries and providing customer support</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">4. Data Security</h2>
                <p className="text-gray-600 leading-relaxed">
                  We take reasonable measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. However, no security system is completely secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">5. Third-Party Services</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our website may include links to third-party services. We are not responsible for their privacy practices and encourage you to review their privacy policies.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">6. Contact Requests</h2>
                <p className="text-gray-600 leading-relaxed">
                  When you submit a contact form or request an inspection, we will use your information to follow up with you regarding your inquiry.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">7. Your Rights</h2>
                <p className="text-gray-600 leading-relaxed">
                  You have the right to request access to your personal information or request its deletion. Please contact us for such requests.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">8. Changes to This Policy</h2>
                <p className="text-gray-600 leading-relaxed">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-charcoal mb-4">9. Contact Us</h2>
                <p className="text-gray-600 leading-relaxed">
                  For questions about this Privacy Policy or our privacy practices, contact us at:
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
