'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown, Phone, MessageCircle } from 'lucide-react'
import { Button } from './ui/button'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const mainNavLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/portfolio', label: 'Portfolio' },
  ]

  const serviceLinks = [
    { href: '/services/pune', label: 'Home Inspection in Pune' },
    { href: '/services/mumbai', label: 'Home Inspection in Mumbai' },
    { href: '/services/bangalore', label: 'Home Inspection in Bangalore' },
    { href: '/services/lonavala', label: 'Home Inspection in Lonavala' },
    { href: '/services/thermal-inspection', label: 'Thermal Inspection' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="flex items-center justify-between h-24">
         <Link href="/" className="flex-shrink-0 hover:opacity-80 transition-opacity">
  <div className="relative h-25 w-25 my-2">
    <Image 
      src="/images/sk-quality-logo.png" 
      alt="SK Quality Home Inspection Logo" 
      fill
      className="object-contain"
      priority
    />
  </div>
</Link>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-all hover-lift"
              >
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-all flex items-center gap-1 group-hover:bg-secondary">
                Services
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-sm text-foreground hover:text-primary hover:bg-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Link */}
            <Link
              href="/contact"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-all hover-lift"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:09168731765" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary hover:text-white transition-all hover-lift">
              <Phone size={16} />
              <span>Call Now</span>
            </a>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white hover-lift">
                Book an Inspection
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden border-t border-border py-4 space-y-2 animate-fade-in-down">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Services Dropdown */}
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="w-full text-left px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors flex items-center justify-between"
              >
                Services
                <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="ml-2 border-l-2 border-primary pl-2 space-y-1 mt-1">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-3 py-2 text-sm text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Contact Link */}
            <Link
              href="/contact"
              className="block px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-4 border-t border-border space-y-2">
              <a href="tel:09168731765" className="block w-full px-4 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary hover:text-white transition-colors text-center">
                <span className="flex items-center justify-center gap-2">
                  <Phone size={16} />
                  Call 09168731765
                </span>
              </a>
              <Link href="/contact" className="block w-full" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                  Book Inspection
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
