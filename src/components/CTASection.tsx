import { Link } from 'react-router-dom';

interface CTASectionProps {
  text: string;
  to: string;
}

export function CTASection({ text, to }: CTASectionProps) {
  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Link
          to={to}
          className="inline-block px-8 py-4 bg-[#DC2626] text-white text-lg font-semibold rounded-full hover:bg-[#B91C1C] transition-all shadow-lg hover:shadow-xl"
        >
          {text}
        </Link>
      </div>
    </div>
  );
}
