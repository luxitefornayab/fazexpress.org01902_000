export function Procurement() {
  const benefits = [
    {
      title: 'Established Supplier Relationships',
      description: 'We work directly with trusted FMCG suppliers to ensure consistent availability across core categories.',
    },
    {
      title: 'Multi-Category FMCG Sourcing',
      description: 'Household essentials, food & grocery, personal care, baby, toys, and pet supplies — all under one procurement pipeline.',
    },
    {
      title: 'Focus on Continuity, Not One-Off Deals',
      description: 'Our procurement prioritises repeat availability over short-term wins, helping retailers plan with confidence.',
    },
    {
      title: 'Procurement You Can Rely On',
      description: 'Clear product sourcing, proper documentation, and dependable fulfilment processes — no grey areas.',
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Our <span className="text-[#E02B2B]">FMCG</span> Procurement Works Better
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-4xl mx-auto">
            We focus on reliable sourcing, consistent availability, and long-term supplier relationships — so our customers don't have to chase stock.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="px-8 py-4 bg-[#E02B2B] text-white rounded-lg font-semibold hover:bg-[#C41E3A] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-base">
            Explore Categories
          </button>
        </div>
      </div>
    </section>
  );
}
