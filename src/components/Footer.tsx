import { Logo } from './Logo';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#E02B2B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          <div className="lg:pr-4">
            <div className="mb-4">
              <Logo variant="white" className="h-20 sm:h-24 lg:h-28" />
            </div>
            <p className="text-gray-100 text-sm leading-relaxed mb-6">
              A trusted independent FMCG wholesaler supplying leading brands across the UK and beyond.
            </p>
            <p className="text-gray-200 text-xs">
              © {currentYear} FAZ Express. All rights reserved.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="#customer"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Become a Customer
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">What We Supply</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#food"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Food & Grocery
                </a>
              </li>
              <li>
                <a
                  href="#household"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Household Essentials
                </a>
              </li>
              <li>
                <a
                  href="#beauty"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Health & Beauty
                </a>
              </li>
              <li>
                <a
                  href="#babycare"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Babycare
                </a>
              </li>
              <li>
                <a
                  href="#toys"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Toys & Games
                </a>
              </li>
              <li>
                <a
                  href="#petcare"
                  className="text-gray-100 text-sm hover:opacity-70 transition-opacity duration-200"
                >
                  Pet Care
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <div>
                <p className="text-gray-100 text-sm">
                  <a
                    href="mailto:info@fazexpress.co.uk"
                    className="hover:opacity-70 transition-opacity duration-200"
                  >
                    info@fazexpress.co.uk
                  </a>
                </p>
              </div>
              <div>
                <p className="text-gray-100 text-sm">
                  <a
                    href="tel:+44XXXXXXXXXX"
                    className="hover:opacity-70 transition-opacity duration-200"
                  >
                    +44 (0)XXXX XXXXXX
                  </a>
                </p>
              </div>
              <div className="pt-2">
                <p className="text-gray-200 text-xs font-medium mb-2">UK-based wholesale supplier</p>
                <div className="flex flex-wrap gap-3 text-xs text-gray-200">
                  <span>UK Distributor</span>
                  <span>•</span>
                  <span>Established Supplier</span>
                  <span>•</span>
                  <span>B2B Only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#C41E3A] border-t border-[#B01A2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-200">
            <a
              href="#privacy"
              className="hover:opacity-70 transition-opacity duration-200"
            >
              Privacy Policy
            </a>
            <span className="text-gray-300">•</span>
            <a
              href="#terms"
              className="hover:opacity-70 transition-opacity duration-200"
            >
              Terms & Conditions
            </a>
            <span className="text-gray-300">•</span>
            <a
              href="#cookies"
              className="hover:opacity-70 transition-opacity duration-200"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
