import { MiniHero } from '../components/MiniHero';
import { CTASection } from '../components/CTASection';
import householdImg from '../assets/household_cleaning_essentials_arrangement.png';
import personalCareImg from '../assets/Personal Care Image.png';
import confectionaryImg from '../assets/Confectionary.png';
import babyCareImg from '../assets/Baby care.png';
import toysImg from '../assets/classic_toys_on_vibrant_backdrop.png';
import petCareImg from '../assets/pet_care_essentials_for_dogs_and_cats.png';

export function BuyFromUs() {
  const categories = [
    {
      name: 'Household Essentials',
      image: householdImg,
    },
    {
      name: 'Personal Care & Toiletries',
      image: personalCareImg,
    },
    {
      name: 'Food & Grocery',
      image: confectionaryImg,
    },
    {
      name: 'Baby Care',
      image: babyCareImg,
    },
    {
      name: 'Toys & Games',
      image: toysImg,
    },
    {
      name: 'Pet Supplies',
      image: petCareImg,
    },
  ];

  const orderingSteps = [
    {
      number: '1',
      text: 'Apply for a trade account',
    },
    {
      number: '2',
      text: 'Access trade pricing',
    },
    {
      number: '3',
      text: 'Place orders for delivery or export',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <MiniHero
        title="Buy From Us"
        subtitle="Wholesale FMCG supply for retailers and trade customers."
      />

      <div className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] text-center mb-12">
            Wholesale FMCG Product Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                  <h3 className="text-white text-xl font-bold p-6">
                    {category.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0F172A] text-center mb-12">
            How Ordering Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {orderingSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-2xl mb-4 mx-auto">
                  {step.number}
                </div>
                <p className="text-[#0F172A] text-lg font-medium">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CTASection text="Become a Customer" to="/register" />
    </div>
  );
}
