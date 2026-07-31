'use client'

import { useState } from 'react'
import { Button } from './ui/button'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyLocation: '',
    propertyType: '',
    serviceRequired: 'Home Inspection',
    preferredDate: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    
    // Prepare WhatsApp message
    const message = `New Inspection Request:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nProperty Location: ${formData.propertyLocation}\nProperty Type: ${formData.propertyType}\nService: ${formData.serviceRequired}\nPreferred Date: ${formData.preferredDate}\n\nMessage: ${formData.message}`
    
    // Try to open WhatsApp
    const whatsappURL = `https://wa.me/919168731765?text=${encodeURIComponent(message)}`
    window.open(whatsappURL, '_blank')
    
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        name: '',
        phone: '',
        email: '',
        propertyLocation: '',
        propertyType: '',
        serviceRequired: 'Home Inspection',
        preferredDate: '',
        message: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="bg-gray-50 rounded-lg p-8 md:p-12 border border-border">
      <h3 className="text-2xl font-bold text-brand-charcoal mb-6">Request an Inspection</h3>

      {submitted ? (
        <div className="text-center py-8 space-y-4">
          <div className="text-5xl">✓</div>
          <p className="text-lg font-semibold text-green-600">Request Sent Successfully!</p>
          <p className="text-gray-600">We will contact you soon to discuss your inspection requirements.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="09XX XXXX XXXX"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
              />
            </div>

            {/* Property Location */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Property Location *
              </label>
              <input
                type="text"
                name="propertyLocation"
                value={formData.propertyLocation}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Building name, area"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Property Type *
              </label>
              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Select property type</option>
                <option>Apartment/Flat</option>
                <option>Independent House</option>
                <option>Row House</option>
                <option>Commercial Space</option>
                <option>Other</option>
              </select>
            </div>

            {/* Service Required */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Service Required *
              </label>
              <select
                name="serviceRequired"
                value={formData.serviceRequired}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Home Inspection</option>
                <option>New Home Inspection</option>
                <option>Resale Home Inspection</option>
                <option>Pre-Possession Inspection</option>
                <option>Snagging</option>
                <option>De-snagging</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Preferred Date */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Preferred Inspection Date
            </label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Additional Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Tell us more about your inspection needs..."
            />
          </div>

          {/* Submit Button */}
          <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
            Request Inspection
          </Button>

          <p className="text-sm text-gray-500 text-center">
            We will contact you to discuss your inspection requirements and availability.
          </p>
        </form>
      )}
    </div>
  )
}
