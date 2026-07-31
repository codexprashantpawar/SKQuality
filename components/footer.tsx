import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: '#f9fafb', borderTop: '4px solid #0d9488' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg" style={{ backgroundColor: '#0d9488', color: '#fff' }}>
                SK
              </div>
              <div>
                <p style={{ color: '#1f2937', fontSize: '16px', fontWeight: '700' }}>SK Quality</p>
                <p style={{ color: '#0d9488', fontSize: '12px', fontWeight: '600' }}>Home Inspection</p>
              </div>
            </div>
            <p style={{ color: '#1f2937', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Inspect With Confidence</p>
            <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>Through Inspection, Honest Report, Peace of Mind.</p>
          </div>

          {/* Navigation */}
          <div className="col-span-1">
            <h3 style={{ color: '#1f2937', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '2px solid #0d9488', paddingBottom: '12px', marginBottom: '16px' }}>
              Navigation
            </h3>
            <ul className="space-y-3">
              <li><Link href="/" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Home</Link></li>
              <li><Link href="/about" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">About Us</Link></li>
              <li><Link href="/inspection-process" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Inspection Process</Link></li>
              <li><Link href="/why-choose-us" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Why Choose Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h3 style={{ color: '#1f2937', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '2px solid #0d9488', paddingBottom: '12px', marginBottom: '16px' }}>
              Services
            </h3>
            <ul className="space-y-3">
              <li><Link href="/services/home-inspection" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Home Inspection</Link></li>
              <li><Link href="/services/snagging-de-snagging" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Snagging / De-snagging</Link></li>
              <li><Link href="/faq" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">FAQ</Link></li>
              <li><Link href="/contact" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-1">
            <h3 style={{ color: '#1f2937', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '2px solid #0d9488', paddingBottom: '12px', marginBottom: '16px' }}>
              Legal
            </h3>
            <ul className="space-y-3">
              <li><Link href="/privacy" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" style={{ color: '#4b5563', fontSize: '14px' }} className="hover:text-primary font-medium transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 style={{ color: '#1f2937', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '2px solid #0d9488', paddingBottom: '12px', marginBottom: '16px' }}>
              Contact
            </h3>
            <div className="space-y-4">
              <div>
                <p style={{ color: '#1f2937', fontSize: '14px', fontWeight: '700', marginBottom: '4px' }}>Akash Pawale</p>
                <p style={{ color: '#6b7280', fontSize: '12px' }}>BE Civil<br/>Structure Quality & Thermography Consultant</p>
              </div>
              <div className="space-y-2">
                <a href="tel:09168731765" className="flex items-center gap-2 hover:text-primary transition-colors" style={{ color: '#4b5563', fontSize: '14px' }}>
                  <Phone size={16} style={{ color: '#0d9488' }} />
                  <span className="font-medium">09168731765</span>
                </a>
                <a href="mailto:skhomeinspection4900@gmail.com" className="flex items-start gap-2 hover:text-primary transition-colors" style={{ color: '#4b5563', fontSize: '14px' }}>
                  <Mail size={16} style={{ color: '#0d9488', marginTop: '2px' }} />
                  <span className="break-all font-medium">skhomeinspection4900@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px', paddingBottom: '0' }}>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p style={{ color: '#6b7280', fontSize: '13px' }}>© {currentYear} SK Quality Home Inspection. All rights reserved.</p>
            <div className="flex items-center gap-2" style={{ color: '#6b7280', fontSize: '13px' }}>
              <MapPin size={14} style={{ color: '#0d9488' }} />
              <span>Pune, Maharashtra, India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
