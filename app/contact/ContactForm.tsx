'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/app/lib/supabase';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappRedirectUrl, setWhatsappRedirectUrl] = useState<string>('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: serviceParam }));
    }
  }, [searchParams]);

  const serviceOptions = [
    { value: '', label: 'General Enquiry' },
    { value: 'social-media-management', label: 'Social Media Management' },
    { value: 'digital-marketing', label: 'Digital Marketing' },
    { value: 'seo-keyword-optimization', label: 'SEO and Keyword Optimization' },
    { value: 'ai-content-creation', label: 'AI-Powered Content Creation' },
    { value: 'website-development', label: 'Website Development' },
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^[0-9+\s()-]{10,}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setSubmitError(null);

    const selectedServiceLabel =
      serviceOptions.find(opt => opt.value === formData.service)?.label ||
      'General Enquiry';

    const { error } = await supabase.from('enquiries').insert([
      {
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service || 'general-enquiry',
        message: formData.message.trim(),
      },
    ]);

    setIsLoading(false);

    if (error) {
      console.error('Supabase insert error:', error.message);
      setSubmitError(
        'Could not send your message right now. Please try again or reach us on WhatsApp.'
      );
      return;
    }

    const encodedLines = [
      encodeURIComponent('*New Enquiry - DigiHigh Solutions*'),
      encodeURIComponent(`*Name:* ${formData.fullName.trim()}`),
      encodeURIComponent(`*Phone:* ${formData.phone.trim()}`),
      encodeURIComponent(`*Email:* ${formData.email.trim()}`),
      encodeURIComponent(`*Service:* ${selectedServiceLabel}`),
      encodeURIComponent(`*Message:* ${formData.message.trim()}`),
    ];

    const url = `https://wa.me{encodedLines.join('%0A')}`;

    setWhatsappRedirectUrl(url);
    setIsSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitted(false);
      setWhatsappRedirectUrl('');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        service: searchParams.get('service') || '',
        message: '',
      });
    }, 8000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitError && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {submitError}
        </div>
      )}

      {isSubmitted && (
        <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm space-y-3">
          <p className="font-medium">
            Thank you! Your enquiry has been saved and we are opening WhatsApp so you can send it directly to our team.
          </p>
          {whatsappRedirectUrl && (
            <a
              href={whatsappRedirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
            >
              Send on WhatsApp Now
            </a>
          )}
        </div>
      )}

      <div>
        <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
          Full Name *
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className={`w-full px-4 py-3 text-slate-900 bg-white placeholder:text-slate-400 border rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all ${
            errors.fullName ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="Enter your full name"
          disabled={isLoading || isSubmitted}
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 text-slate-900 bg-white placeholder:text-slate-400 border rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all ${
            errors.email ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="your.email@example.com"
          disabled={isLoading || isSubmitted}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
          Phone Number *
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`w-full px-4 py-3 text-slate-900 bg-white placeholder:text-slate-400 border rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all ${
            errors.phone ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="+91 12345 67890"
          disabled={isLoading || isSubmitted}
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
        )}
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
          Service Interested In
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3 text-slate-900 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
          disabled={isLoading || isSubmitted}
        >
          {serviceOptions.map(option => (
            <option key={option.value} value={option.value} className="text-slate-900 bg-white">
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
          Project Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className={`w-full px-4 py-3 text-slate-900 bg-white placeholder:text-slate-400 border rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all resize-none ${
            errors.message ? 'border-red-500' : 'border-slate-300'
          }`}
          placeholder="Tell us about your project and how we can help..."
          disabled={isLoading || isSubmitted}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading || isSubmitted}
        className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 ${
          isLoading
            ? 'bg-gray-400 cursor-not-allowed'
            : isSubmitted
            ? 'bg-green-600'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:scale-105'
        }`}
      >
        {isLoading
          ? 'Sending Message...'
          : isSubmitted
          ? 'Message Sent Successfully!'
          : 'Send Message'}
      </button>
    </form>
  );
}
