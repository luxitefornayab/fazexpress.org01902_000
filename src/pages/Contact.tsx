import { useState } from 'react';
import { MiniHero } from '../components/MiniHero';
import { Mail, Phone, Globe, Clock } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'General',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const infoCards = [
    {
      icon: Mail,
      title: 'Email',
      content: 'info@fazexwholesale.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: 'Available on request',
    },
    {
      icon: Globe,
      title: 'Coverage',
      content: 'UK & Europe',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Mon-Fri: 9am-5pm GMT',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <MiniHero
        title="Contact Us"
        subtitle="Get in touch with our team for trade enquiries or procurement questions."
      />

      <div className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-8">
                Get In Touch
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {infoCards.map((card, index) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-xl p-6 border border-gray-200"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#DC2626]/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-[#DC2626]" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-500 mb-1">
                        {card.title}
                      </h3>
                      <p className="text-[#0F172A] font-medium">
                        {card.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-8">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-[#0F172A] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#0F172A] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-[#0F172A] mb-2"
                  >
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-[#0F172A] mb-2"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent"
                  >
                    <option value="General">General</option>
                    <option value="Trade Account">Trade Account</option>
                    <option value="Procurement">Procurement</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#0F172A] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#DC2626] text-white text-lg font-semibold rounded-full hover:bg-[#B91C1C] transition-all shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>

                {submitted && (
                  <p className="text-green-600 text-center font-medium">
                    Message sent successfully!
                  </p>
                )}
              </form>

              <p className="text-gray-600 text-sm mt-6 text-center">
                We usually respond within one working day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
