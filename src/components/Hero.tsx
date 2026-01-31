import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import cleaningImage from '../assets/household_cleaning_essentials_arrangement.png';
import personalCareImage from '../assets/Personal Care Image.png';
import foodGroceryImage from '../assets/Confectionary.png';
import babyProductsImage from '../assets/Baby care.png';
import toysImage from '../assets/classic_toys_on_vibrant_backdrop.png';
import petCareImage from '../assets/pet_care_essentials_for_dogs_and_cats.png';

const slides = [
  {
    image: cleaningImage,
    title: 'Household Essentials',
    subtitle: 'Premium cleaning and household products from trusted brands',
    backgroundPosition: '65% center',
  },
  {
    image: personalCareImage,
    title: 'Personal Care',
    subtitle: 'Quality health and beauty products at wholesale prices',
    backgroundPosition: 'center center',
  },
  {
    image: foodGroceryImage,
    title: 'Food & Grocery',
    subtitle: 'Wide selection of food and beverage products from leading brands',
    backgroundPosition: 'center center',
  },
  {
    image: babyProductsImage,
    title: 'Baby Care',
    subtitle: 'Everything for baby care from leading brands',
    backgroundPosition: '65% center',
  },
  {
    image: toysImage,
    title: 'Toys & Games',
    subtitle: 'Classic toys and entertainment for all ages',
    backgroundPosition: '65% center',
  },
  {
    image: petCareImage,
    title: 'Pet Supplies',
    subtitle: 'Complete range of pet food and accessories',
    backgroundPosition: '65% center',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }
    if (isRightSwipe) {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <section
      ref={containerRef}
      className="relative h-[75vh] sm:h-[80vh] lg:h-[85vh] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(${(index - currentSlide) * 100}%)`,
              willChange: 'transform',
            }}
          >
            <div
              className="absolute inset-0 bg-cover bg-no-repeat"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: slide.backgroundPosition,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 via-30% to-transparent" />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 h-full">
        <div className="flex items-center h-full py-12 lg:py-20">
          <div className="max-w-3xl space-y-6 lg:space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] transition-all duration-700">
              <span className="text-white block">UK's Leading Independent</span>
              <span className="text-[#E02B2B] block">FMCG Wholesale Supplier</span>
              <span className="text-white block text-3xl sm:text-4xl lg:text-5xl mt-2">{slides[currentSlide].title}</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-50 leading-relaxed max-w-2xl transition-all duration-700">
              {slides[currentSlide].subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button className="px-8 py-4 bg-[#E02B2B] text-white rounded-lg font-semibold hover:bg-[#C41E3A] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-base">
                Browse Products
              </button>
              <Link
                to="/register"
                className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all text-base text-center"
              >
                Become a Customer
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-[#E02B2B] w-8'
                : 'bg-white/60 hover:bg-white/90'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
