import Image from 'next/image'

export function InspectionShowcase() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium text-primary mb-4">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            Two Types of Inspections
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4 leading-tight">
            Pre-Possession <span className="text-primary">vs</span> New Flat Inspection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Understand the key differences and benefits of each inspection type
          </p>
        </div>

        {/* Showcase Image */}
        <div className="relative h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-primary/20 animate-fade-in-right hover-glow">
          <Image
            src="/images/pre-possession-vs-new-flat.png"
            alt="Comparison between pre-possession inspection and new flat inspection benefits"
            fill
            className="object-cover image-hd"
            quality={95}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
          />
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="space-y-4 animate-fade-in-left p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl border border-primary/10 hover-lift">
            <h3 className="text-2xl font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-3xl">🏗️</span>
              Pre-Possession Inspection
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Identify common areas and structural concerns</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Document defects before possession</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Discuss rectification with builder</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Negotiate repairs before handover</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4 animate-fade-in-right p-6 bg-gradient-to-br from-white to-green-50 rounded-xl border border-accent/10 hover-lift" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-2xl font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-3xl">🏢</span>
              New Flat Inspection
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Flat-specific defect identification</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Identify hidden defects and quality issues</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Ensure worry-free living after possession</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold text-lg mt-0.5">✓</span>
                <span className="font-medium">Document observations for reference</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
