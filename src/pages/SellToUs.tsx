import { MiniHero } from '../components/MiniHero';
import { CTASection } from '../components/CTASection';
import { CheckCircle2, XCircle } from 'lucide-react';

export function SellToUs() {
  const weBuy = [
    'Branded FMCG goods',
    'Ongoing or repeatable stock',
    'Retail-ready packaging',
    'Clear product documentation',
  ];

  const weDontBuy = [
    'Short-dated or distressed stock',
    'Unbranded goods',
    'Grey-market products',
    'One-off clearance deals',
  ];

  return (
    <div className="min-h-screen bg-white">
      <MiniHero
        title="Sell to FAZEX Wholesale"
        subtitle="We work with suppliers offering consistent FMCG stock suitable for retail and trade distribution."
      />

      <div className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A]">What We Buy</h2>
              </div>
              <ul className="space-y-4">
                {weBuy.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-[#0F172A]">What We Don't Buy</h2>
              </div>
              <ul className="space-y-4">
                {weDontBuy.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <CTASection text="Contact Our Procurement Team" to="/contact" />
    </div>
  );
}
