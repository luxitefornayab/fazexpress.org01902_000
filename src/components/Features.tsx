import priceTrackingIcon from '../assets/clipboard_icon_faz_express.png';
import bulkInventoryIcon from '../assets/bulk-inventory-icon.png';
import logisticsIcon from '../assets/logistics-icon.png';

const features = [
  {
    icon: priceTrackingIcon,
    title: 'Competitive Pricing',
    description: 'Best wholesale prices with transparent cost tracking and regular market analysis',
  },
  {
    icon: bulkInventoryIcon,
    title: 'Bulk Inventory',
    description: 'Large stock availability with flexible order quantities for all your business needs',
  },
  {
    icon: logisticsIcon,
    title: 'Fast Delivery',
    description: 'Efficient logistics network ensuring prompt delivery across the UK',
  },
];

export function Features() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose FAZEX Wholesale
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Industry-leading wholesale service with competitive pricing, extensive inventory, and reliable delivery across the UK.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-64 h-64 mb-6 flex items-center justify-center">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    console.error(`Failed to load image: ${feature.title}`);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-base text-gray-600 leading-relaxed max-w-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
