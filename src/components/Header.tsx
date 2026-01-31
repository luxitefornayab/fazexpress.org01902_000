import { useState } from 'react';
import { LogIn, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { SignInModal } from './SignInModal';

export function Header() {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-28 sm:h-32 lg:h-36 gap-4 sm:gap-8">
            <Link to="/" className="flex items-center flex-shrink-0">
              <Logo className="h-24 sm:h-28 lg:h-32" />
            </Link>

            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
              <Link to="/" className="text-gray-900 hover:text-[#DC2626] font-semibold transition-colors text-[15px]">
                Home
              </Link>
              <Link to="/about" className="text-gray-900 hover:text-[#DC2626] font-semibold transition-colors text-[15px]">
                About Us
              </Link>
              <Link to="/buy-from-us" className="text-gray-900 hover:text-[#DC2626] font-semibold transition-colors text-[15px]">
                Buy From Us
              </Link>
              <Link to="/sell-to-us" className="text-gray-900 hover:text-[#DC2626] font-semibold transition-colors text-[15px]">
                Sell To Us
              </Link>
              <Link to="/faqs" className="text-gray-900 hover:text-[#DC2626] font-semibold transition-colors text-[15px]">
                FAQs
              </Link>
              <Link to="/contact" className="text-gray-900 hover:text-[#DC2626] font-semibold transition-colors text-[15px]">
                Contact Us
              </Link>
            </nav>

            <div className="hidden lg:flex items-center gap-3 xl:gap-4">
              <button
                onClick={() => setIsSignInOpen(true)}
                className="flex items-center gap-2 text-gray-900 hover:text-[#DC2626] font-medium transition-colors text-sm whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden xl:inline">Sign In</span>
              </button>

              <Link
                to="/register"
                className="px-4 xl:px-6 py-2.5 bg-[#DC2626] text-white rounded-full font-semibold hover:bg-[#B91C1C] transition-all shadow-sm hover:shadow-md text-sm whitespace-nowrap"
              >
                Become a Customer
              </Link>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden px-4 py-2.5 bg-[#DC2626] text-white rounded-full font-semibold text-sm flex items-center gap-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{isMobileMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
              >
                About Us
              </Link>
              <Link
                to="/buy-from-us"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
              >
                Buy From Us
              </Link>
              <Link
                to="/sell-to-us"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
              >
                Sell To Us
              </Link>
              <Link
                to="/faqs"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
              >
                FAQs
              </Link>
              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
              >
                Contact Us
              </Link>

              <div className="pt-4 space-y-2 border-t border-gray-200 mt-4">
                <button
                  onClick={() => {
                    closeMobileMenu();
                    setIsSignInOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-gray-900 hover:bg-gray-50 hover:text-[#DC2626] font-semibold rounded-lg transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="block w-full px-4 py-3 bg-[#DC2626] text-white text-center rounded-lg font-semibold hover:bg-[#B91C1C] transition-all shadow-sm"
                >
                  Become a Customer
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
    </>
  );
}
