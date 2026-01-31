import cleaningImage from '../assets/household_cleaning_essentials_arrangement.png';
import personalCareImage from '../assets/Personal Care Image.png';
import toysImage from '../assets/classic_toys_on_vibrant_backdrop.png';
import petCareImage from '../assets/pet_care_essentials_for_dogs_and_cats.png';
import foodGroceryImage from '../assets/Confectionary.png';
import babyProductsImage from '../assets/Baby care.png';

const categories = [
  {
    title: 'HOUSEHOLD',
    image: cleaningImage,
    bgColor: 'bg-gradient-to-br from-green-200 to-green-300',
    textColor: 'text-white',
  },
  {
    title: 'CONFECTIONERY',
    image: foodGroceryImage,
    bgColor: 'bg-gradient-to-br from-slate-700 to-slate-900',
    textColor: 'text-white',
  },
  {
    title: 'TOILETRIES',
    image: personalCareImage,
    bgColor: 'bg-gradient-to-br from-pink-200 to-pink-300',
    textColor: 'text-white',
  },
  {
    title: 'TOYS & GAMES',
    image: toysImage,
    bgColor: 'bg-gradient-to-br from-blue-200 to-blue-300',
    textColor: 'text-white',
  },
  {
    title: 'PET SUPPLIES',
    image: petCareImage,
    bgColor: 'bg-gradient-to-br from-rose-300 to-pink-400',
    textColor: 'text-white',
  },
  {
    title: 'BABY CARE',
    image: babyProductsImage,
    bgColor: 'bg-gradient-to-br from-amber-200 to-yellow-300',
    textColor: 'text-white',
  },
];

export function Categories() {
  return (
    <>
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Leading brands across every{' '}
              <span className="text-[#E02B2B]">FMCG</span> sector
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
              We've been serving the UK retail market for over 60 years, delivering quality products
              and exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <a
                key={index}
                href="#"
                className={`relative block overflow-hidden rounded-2xl shadow-lg aspect-[16/9] group transition-all duration-[250ms] hover:-translate-y-[6px] hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#DC2626]/40 ${category.bgColor}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${category.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                </div>

                <div className="relative z-10 flex items-center h-full px-8 py-6">
                  <h3 className="text-white font-black text-3xl sm:text-4xl lg:text-5xl uppercase drop-shadow-2xl leading-tight">
                    {category.title}
                  </h3>
                </div>
              </a>
            ))}

            <a
              href="#"
              className="relative block overflow-hidden rounded-2xl shadow-lg aspect-[16/9] bg-gradient-to-br from-white to-gray-50 border-4 border-[#0096D6] group transition-all duration-[250ms] hover:-translate-y-[6px] hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0096D6]/40"
            >
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="text-center">
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#0096D6] mb-2 transition-transform duration-[250ms] group-hover:scale-110">
                    Over 70
                  </div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0096D6] uppercase tracking-wide leading-tight">
                    DIFFERENT<br />CATEGORIES
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <div className="w-full bg-[#E02B2B] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Company Statistics and Achievements</h2>
          <div className="grid grid-cols-4 gap-4 sm:gap-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                65+
              </div>
              <div className="text-base sm:text-lg text-white">
                Years Experience
              </div>
            </div>

            <div className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                45+
              </div>
              <div className="text-base sm:text-lg text-white">
                Countries Served
              </div>
            </div>

            <div className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                5k+
              </div>
              <div className="text-base sm:text-lg text-white">
                Products Available
              </div>
            </div>

            <div className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                24/7
              </div>
              <div className="text-base sm:text-lg text-white">
                Customer Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
