import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingActions } from '@/components/floating-actions'
import { FAQChatbot } from '@/components/faq-chatbot'
import Image from 'next/image'
import { CheckCircle, MapPin } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Portfolio | SK Quality Home Inspection',
  description: 'View our completed home inspection projects in Pune. Professional inspections for premium residential properties.',
  openGraph: {
    title: 'Our Portfolio | SK Quality Home Inspection',
    description: 'View our completed home inspection projects in Pune.',
    type: 'website',
  },
}

interface Project {
  id: number
  name: string
  location: string
  status: 'Completed'
  image: string
}

const projects: Project[] = [
  {
    id: 1,
    name: 'VTP Sierra',
    location: 'Baner, Pune',
    status: 'Completed',
    image: '/images/portfolio/vtp-sierra.png',
  },
  {
    id: 2,
    name: 'Vision Altia',
    location: 'Ravet, Pune',
    status: 'Completed',
    image: '/images/portfolio/vision-altia.png',
  },
  {
    id: 3,
    name: 'Zen Elite',
    location: 'Kharadi, Pune',
    status: 'Completed',
    image: '/images/portfolio/zen-elite.png',
  },
  {
    id: 4,
    name: 'Megapolis Mystic',
    location: 'Hinjewadi, Pune',
    status: 'Completed',
    image: '/images/portfolio/megapolis-mystic.png',
  },
  {
    id: 5,
    name: 'Shapoorji Pallonji Joyville Spectra',
    location: 'Hinjewadi, Pune',
    status: 'Completed',
    image: '/images/portfolio/shapoorji-pallonji.png',
  },
  {
    id: 6,
    name: 'Gera World of Joy',
    location: 'Kharadi, Pune',
    status: 'Completed',
    image: '/images/portfolio/gera-world-of-joy.png',
  },
]

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium text-primary">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                Our Portfolio
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-charcoal leading-tight max-w-3xl mx-auto">
                Projects We&apos;ve Inspected in <span className="text-primary">Pune</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Trusted by homeowners across Pune&apos;s premium residential projects. Our thorough inspections help ensure defect-free possession.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="group rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-2xl transition-all duration-300 animate-fade-in-up hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      quality={90}
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2 animate-scale-in">
                      <CheckCircle size={16} className="text-primary" />
                      <span className="text-sm font-bold text-primary">{project.status}</span>
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4 bg-white">
                    <div>
                      <h3 className="text-xl font-bold text-brand-charcoal group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={18} className="text-accent flex-shrink-0" />
                      <span className="text-base font-medium">{project.location}</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Status</p>
                        <p className="text-sm font-bold text-primary mt-1">Completed</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Verification</p>
                        <p className="text-sm font-bold text-primary mt-1">Certified</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: '500+', label: 'Inspections Done' },
                { number: '5+', label: 'Years in Business' },
                { number: '100%', label: 'Satisfaction Rate' },
                { number: '50+', label: 'Active Projects' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center space-y-2 p-6 bg-white rounded-xl border border-border animate-bounce-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <p className="text-4xl md:text-5xl font-bold text-primary">{stat.number}</p>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Your Project Could Be Next</h2>
            <p className="text-lg text-primary-foreground/90">
              Join hundreds of satisfied homeowners who have trusted us with their inspections.
            </p>
            <a href="/contact" className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-all hover-lift">
              Book an Inspection Now
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
      <FAQChatbot />
    </>
  )
}
