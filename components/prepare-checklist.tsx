export function PrepareChecklist() {
  const checklist = [
    'Ensure the property is accessible',
    'Ensure electricity is available where possible',
    'Ensure water supply is available where possible',
    'Keep rooms and surfaces accessible',
    'Keep relevant documents available if required',
    'Coordinate access with the builder, seller, or society',
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal mb-4">
            How to Prepare for Your Inspection
          </h2>
          <p className="text-lg text-gray-600">
            Follow these simple steps to ensure a smooth inspection process.
          </p>
        </div>

        {/* Checklist */}
        <div className="bg-gray-50 rounded-lg p-8 border border-border space-y-4">
          {checklist.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold mt-0.5">
                ✓
              </div>
              <p className="text-gray-700 pt-0.5">{item}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Note:</span> Inspection scope may vary depending on property condition, access, and availability of utilities.
          </p>
        </div>
      </div>
    </section>
  )
}
