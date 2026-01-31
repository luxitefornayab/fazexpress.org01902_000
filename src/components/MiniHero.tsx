interface MiniHeroProps {
  title: string;
  subtitle: string;
}

export function MiniHero({ title, subtitle }: MiniHeroProps) {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
