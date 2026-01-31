import { useState, useEffect } from 'react';
import { Info } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface FormData {
  name: string;
  email: string;
  telephone: string;
  companyName: string;
  address: string;
  city: string;
  countyState: string;
  postalCode: string;
  country: string;
  vatNumber: string;
  businessType: string;
  websiteLink: string;
  platformType: string;
  isExporting: boolean;
  hasMultipleShops: boolean;
  categories: string[];
}

const categories = [
  'Toiletries',
  'Drinks/Confectionery',
  'Household',
  'Clearance',
  'Wholesaling',
  'Fragrances',
  'Baby Care',
  'Toys & Games',
  'Pet Supplies',
];

export function Registration() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    telephone: '',
    companyName: '',
    address: '',
    city: '',
    countyState: '',
    postalCode: '',
    country: 'United Kingdom',
    vatNumber: '',
    businessType: '',
    websiteLink: '',
    platformType: '',
    isExporting: false,
    hasMultipleShops: false,
    categories: [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailExists, setEmailExists] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const checkEmailExists = async (email: string) => {
    if (!email || !email.includes('@')) return;

    const { data } = await supabase
      .from('customer_registrations')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    setEmailExists(!!data);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (formData.email) {
        checkEmailExists(formData.email);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [formData.email]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.email.includes('@')) newErrors.email = 'Please enter a valid email';
    if (!formData.telephone.trim()) newErrors.telephone = 'Telephone is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    if (!formData.businessType) newErrors.businessType = 'Business type is required';
    if (!termsAccepted) newErrors.terms = 'You must accept the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || emailExists) return;

    setIsSubmitting(true);

    const { error } = await supabase.from('customer_registrations').insert([
      {
        name: formData.name,
        email: formData.email,
        telephone: formData.telephone,
        company_name: formData.companyName,
        address: formData.address,
        city: formData.city,
        county_state: formData.countyState,
        postal_code: formData.postalCode,
        country: formData.country,
        vat_number: formData.vatNumber,
        business_type: formData.businessType,
        website_link: formData.websiteLink,
        platform_type: formData.platformType,
        is_exporting: formData.isExporting,
        has_multiple_shops: formData.hasMultipleShops,
        categories: formData.categories,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setErrors({ submit: 'An error occurred. Please try again.' });
    } else {
      setSubmitSuccess(true);
    }
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleCategoryToggle = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const isFormValid =
    formData.name &&
    formData.email &&
    formData.telephone &&
    formData.companyName &&
    formData.address &&
    formData.city &&
    formData.postalCode &&
    formData.businessType &&
    termsAccepted &&
    !emailExists;

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg p-8 text-center shadow-sm border border-gray-200">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Received</h2>
            <p className="text-gray-600">
              Your application has been received. Our team will review and contact you shortly.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
          Register to become a customer
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-24 space-y-8">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3">Contact</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Enter some basic contact information to start. If your email address already exists on our system we can stop here.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-9">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      {emailExists && (
                        <p className="text-sm text-red-600 mt-1">
                          An account already exists with this email. Please sign in.
                        </p>
                      )}
                      {errors.email && !emailExists && (
                        <p className="text-sm text-red-600 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Telephone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.telephone}
                        onChange={(e) => handleInputChange('telephone', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      {errors.telephone && <p className="text-sm text-red-600 mt-1">{errors.telephone}</p>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                <div className="lg:col-span-3">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">Company</h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    Please enter your full company name and address. We strongly recommend entering a registered business address and not residential as your application is unlikely to be successful otherwise.
                  </p>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-gray-900 text-sm mb-2">FAQ</h3>
                        <p className="text-xs text-gray-700 leading-relaxed">
                          Our minimum order for non-Export is a strict £1600 ex VAT on our delivery routes.
                          <br />
                          <br />
                          Outside these UK routes our minimum order is £2500 ex VAT.
                          <br />
                          <br />
                          All new accounts are created on a pro-forma basis and VAT must be paid up-front.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-9">
                  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => handleInputChange('companyName', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {errors.companyName && <p className="text-sm text-red-600 mt-1">{errors.companyName}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {errors.address && <p className="text-sm text-red-600 mt-1">{errors.address}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            City <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          {errors.city && <p className="text-sm text-red-600 mt-1">{errors.city}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">County / State</label>
                          <input
                            type="text"
                            value={formData.countyState}
                            onChange={(e) => handleInputChange('countyState', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            ZIP / Postal code <span className="text-red-600">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.postalCode}
                            onChange={(e) => handleInputChange('postalCode', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          {errors.postalCode && <p className="text-sm text-red-600 mt-1">{errors.postalCode}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                          <select
                            value={formData.country}
                            onChange={(e) => handleInputChange('country', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option>United Kingdom</option>
                            <option>United States</option>
                            <option>Ireland</option>
                            <option>France</option>
                            <option>Germany</option>
                            <option>Spain</option>
                            <option>Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">VAT No.</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-l">
                              GB
                            </span>
                            <input
                              type="text"
                              value={formData.vatNumber}
                              onChange={(e) => handleInputChange('vatNumber', e.target.value)}
                              className="flex-1 px-4 py-2 border border-gray-300 rounded-r focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                <div className="lg:col-span-3">
                  <h2 className="text-lg font-bold text-gray-900">Business Nature</h2>
                </div>

                <div className="lg:col-span-9">
                  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Business Type <span className="text-red-600">*</span>
                        </label>
                        <select
                          value={formData.businessType}
                          onChange={(e) => handleInputChange('businessType', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select One</option>
                          <option>Retailer</option>
                          <option>Online Seller</option>
                          <option>Wholesaler</option>
                          <option>Distributor</option>
                          <option>Other</option>
                        </select>
                        {errors.businessType && <p className="text-sm text-red-600 mt-1">{errors.businessType}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Website Link</label>
                        <input
                          type="url"
                          placeholder="http://"
                          value={formData.websiteLink}
                          onChange={(e) => handleInputChange('websiteLink', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Website, Amazon or eBay?
                        </label>
                        <select
                          value={formData.platformType}
                          onChange={(e) => handleInputChange('platformType', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Website, Amazon or eBay?</option>
                          <option>Website</option>
                          <option>Amazon</option>
                          <option>eBay</option>
                          <option>Multiple Platforms</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={formData.isExporting}
                            onChange={(e) => handleInputChange('isExporting', e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">I am exporting goods outside of the UK</span>
                        </label>

                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={formData.hasMultipleShops}
                            onChange={(e) => handleInputChange('hasMultipleShops', e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">I have multiple shops/sites</span>
                        </label>
                      </div>

                      <div className="pt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Please select all that apply.
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {categories.map((category) => (
                            <label key={category} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={formData.categories.includes(category)}
                                onChange={() => handleCategoryToggle(category)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-700">{category}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-3">
                  <h2 className="text-lg font-bold text-gray-900">Complete Application</h2>
                </div>

                <div className="lg:col-span-9">
                  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-gray-900 mb-2">Trading Agreement</h3>
                      <p className="text-xs text-gray-600 leading-relaxed mb-4">
                        Supplied Trading (an unincorporated association trading on behalf of Supplied Trading Ltd) terms and conditions and the Goods and Services Act (1982) apply to all contracts.
                      </p>

                      <div className="space-y-2 text-xs text-gray-600">
                        <p>
                          • I am an authorised person to act on behalf of this company and I have included information that to my knowledge is complete
                        </p>
                        <p>
                          • I have confirmed this trading will be entirely business to business. It is NOT in any capacity personal and is excluded from the cooling off periods in the Consumer Rights Act and any precedent directives
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-bold text-gray-900 mb-2">Terms & Conditions</h3>
                      <p className="text-xs text-gray-600 mb-4">
                        Please read the terms and conditions policy. By clicking on submit this application you accordingly agree to our terms.
                      </p>

                      <label className="flex items-start gap-2 mb-4">
                        <input
                          type="checkbox"
                          checked={termsAccepted}
                          onChange={(e) => setTermsAccepted(e.target.checked)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
                        />
                        <span className="text-sm text-gray-700">
                          I accept the{' '}
                          <a href="#" className="text-blue-600 hover:underline">
                            terms and conditions
                          </a>
                        </span>
                      </label>
                      {errors.terms && <p className="text-sm text-red-600 mb-4">{errors.terms}</p>}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={!isFormValid || isSubmitting}
                          className="px-8 py-3 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? 'Submitting...' : 'Become a Customer'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
