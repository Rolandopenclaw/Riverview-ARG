'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Loader2 } from 'lucide-react';

interface FormData {
  company_name: string;
  contact_name: string;
  email: string;
  phone: string;
  requirements: string;
}

interface FormErrors {
  company_name?: string;
  contact_name?: string;
  email?: string;
  requirements?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    requirements: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.company_name.trim()) {
      newErrors.company_name = 'Company name is required';
    }

    if (!formData.contact_name.trim()) {
      newErrors.contact_name = 'Contact name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.requirements.trim()) {
      newErrors.requirements = 'Please describe your requirements';
    } else if (formData.requirements.trim().length < 10) {
      newErrors.requirements = 'Please provide more details (at least 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/employer/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.json();
        setIsSuccess(true);
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          requirements: '',
        });

        // Reset success message after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit form');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert(error instanceof Error ? error.message : 'Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 shadow-2xl rounded-3xl overflow-hidden">
          {/* Left Panel - Navy Background */}
          <div
            className="md:col-span-2 p-8 lg:p-12 text-white"
            style={{ backgroundColor: '#001A33' }}
          >
            <h2 className="text-3xl font-bold mb-6">Employer Contact</h2>
            <p className="text-gray-300 mb-8">
              Looking to partner with us or hire surplus funds recovery specialists? Get in touch with our team.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#F8FF00' }}
                >
                  <Mail className="w-6 h-6 text-[#001A33]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-gray-300 text-sm">contact@riverviewassetsrecoverygroup.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#F8FF00' }}
                >
                  <Phone className="w-6 h-6 text-[#001A33]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-gray-300 text-sm">(813) 444-4241</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#F8FF00' }}
                >
                  <MapPin className="w-6 h-6 text-[#001A33]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Address</h3>
                  <p className="text-gray-300 text-sm">PO Box 641632</p>
                  <p className="text-gray-300 text-sm">Riverview, FL 33578</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Form Area */}
          <div className="md:col-span-3 p-8 lg:p-12 bg-white dark:bg-gray-800">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Employer Contact Form
            </h3>

            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-4 animate-bounce"
                  style={{ backgroundColor: '#F8FF00' }}
                >
                  <Check className="w-10 h-10 text-[#001A33]" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Submission Received!
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  Thank you for contacting us. We'll review your requirements and get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Company Name */}
                <div>
                  <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="company_name"
                    value={formData.company_name}
                    onChange={handleInputChange('company_name')}
                    className={`w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-700 dark:text-white border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                      errors.company_name
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-200 dark:border-gray-600 focus:border-[#001A33] focus:ring-[#001A33]/20'
                    }`}
                    placeholder="Your company name"
                  />
                  {errors.company_name && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.company_name}</p>
                  )}
                </div>

                {/* Contact Name */}
                <div>
                  <label htmlFor="contact_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    id="contact_name"
                    value={formData.contact_name}
                    onChange={handleInputChange('contact_name')}
                    className={`w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-700 dark:text-white border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                      errors.contact_name
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-200 dark:border-gray-600 focus:border-[#001A33] focus:ring-[#001A33]/20'
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.contact_name && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.contact_name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    className={`w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-700 dark:text-white border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-200 dark:border-gray-600 focus:border-[#001A33] focus:ring-[#001A33]/20'
                    }`}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleInputChange('phone')}
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-700 dark:text-white border-2 border-gray-200 dark:border-gray-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:border-[#001A33] focus:ring-[#001A33]/20"
                    placeholder="(555) 123-4567"
                  />
                </div>

                {/* Requirements */}
                <div>
                  <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Requirements / Project Details *
                  </label>
                  <textarea
                    id="requirements"
                    value={formData.requirements}
                    onChange={handleInputChange('requirements')}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-700 dark:text-white border-2 transition-all duration-200 focus:outline-none focus:ring-2 resize-none ${
                      errors.requirements
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-200 dark:border-gray-600 focus:border-[#001A33] focus:ring-[#001A33]/20'
                    }`}
                    placeholder="Describe your project requirements and what you're looking for..."
                  />
                  {errors.requirements && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.requirements}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-2xl text-white font-semibold transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
                  style={{ backgroundColor: '#001A33' }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
