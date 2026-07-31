import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle, MapPin, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'

export function PortfolioPreview() {
  const featuredProjects = [
    {
      id: 1,
      name: 'VTP Sierra',
      location: 'Baner, Pune',
      image: '/images/portfolio/vtp-sierra.png',
    },
    {
      id: 2,
      name: 'Zen Elite',
      location: 'Kharadi, Pune',
      image: '/images/portfolio/zen-elite.png',
    },
    {
      id: 3,
      name: 'Megapolis Mystic',
      location: 'Hinjewadi, Pune',
      image: '/images/portfolio/megapolis-mystic.png',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium text-primary">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            Our Work
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal">
            Featured <span className="text-primary">Portfolio</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Premium residential projects we&apos;ve inspected across Pune
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-xl transition-all duration-300 animate-fade-in-up hover-lift bg-white"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={90}
                />
                
                {/* Status Badge */}
                <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1.5 shadow-lg flex items-center gap-2 animate-scale-in">
                  <CheckCircle size={14} className="text-primary" />
                  <span className="text-xs font-bold text-primary">Completed</span>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-brand-charcoal group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={16} className="text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">{project.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <Link href="/portfolio">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2 hover-lift">
              View All Projects
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
