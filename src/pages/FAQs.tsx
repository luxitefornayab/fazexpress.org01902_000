import { useState } from 'react';
import { MiniHero } from '../components/MiniHero';
import { CTASection } from '../components/CTASection';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSection {
  category: string;
  faqs: FAQ[];
}

export function FAQs() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  const faqSections: FAQSection[] = [
    {
      category: 'Accounts',
      faqs: [
        {
          question: 'Who can apply for a trade account?',
          answer: 'Registered businesses, retailers, and approved trade customers operating in the UK and Europe.',
        },
        {
          question: 'Are accounts pro-forma?',
          answer: 'Most new accounts operate on a pro-forma basis initially. Credit terms may be available after establishing a trading relationship.',
        },
      ],
    },
    {
      category: 'Orders',
      faqs: [
        {
          question: 'What is the minimum order value?',
          answer: 'Minimum order values vary by category and destination. Contact our team for specific requirements.',
        },
        {
          question: 'Do you supply export orders?',
          answer: 'Yes, we handle export orders to Europe and other approved destinations.',
        },
      ],
    },
    {
      category: 'Products',
      faqs: [
        {
          question: 'Which categories do you supply?',
          answer: 'Household essentials, personal care, food and grocery, baby care, toys, and pet supplies.',
        },
        {
          question: 'Do you only supply branded goods?',
          answer: 'Yes, we focus exclusively on branded FMCG products suitable for retail distribution.',
        },
      ],
    },
    {
      category: 'Support',
      faqs: [
        {
          question: 'How do I contact your team?',
          answer: 'Use the contact form on our Contact Us page or email us directly. We respond within one working day.',
        },
        {
          question: 'What are your response times?',
          answer: 'We typically respond to enquiries within one working day during business hours.',
        },
      ],
    },
  ];

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      <MiniHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our wholesale FMCG supply services."
      />

      <div className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-12 last:mb-0">
              <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.faqs.map((faq, faqIndex) => {
                  const key = `${sectionIndex}-${faqIndex}`;
                  const isOpen = openItems[key];
                  return (
                    <div
                      key={key}
                      className="border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(key)}
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-lg font-semibold text-[#0F172A] pr-4">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <CTASection text="Apply for an Account" to="/register" />
    </div>
  );
}
