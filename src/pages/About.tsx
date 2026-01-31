import { MiniHero } from '../components/MiniHero';
import { ProcessStrip } from '../components/ProcessStrip';
import { CTASection } from '../components/CTASection';
import { Package, Grid3x3, Users } from 'lucide-react';

export function About() {
  const focusCards = [
    {
      icon: Package,
      title: 'Direct Procurement',
      description: 'We work directly with suppliers to maintain consistency and reduce unnecessary intermediaries.',
    },
    {
      icon: Grid3x3,
      title: 'Multi-Category FMCG',
      description: 'Household, grocery, personal care, baby, toys, and pet supplies — all sourced under one procurement process.',
    },
    {
      icon: Users,
      title: 'Trade-Only Supply',
      description: 'We work exclusively with registered businesses and approved trade customers.',
    },
  ];

  const processSteps = ['Request', 'Source', 'Confirm', 'Deliver'];

  return (
    <div className="min-h-screen bg-white">
      <MiniHero
        title="About FAZEX Wholesale"
        subtitle="We source and supply branded FMCG products across multiple categories, supporting retailers with reliable procurement and straightforward trade terms."
      />

      <div className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] text-center mb-12">
            Our FMCG Wholesale Focus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {focusCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 rounded-full bg-[#DC2626]/10 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-[#DC2626]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-4">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ProcessStrip steps={processSteps} />

      <CTASection text="Apply for a Trade Account" to="/register" />
    </div>
  );
}
