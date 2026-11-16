import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactForm from './ContactForm';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Contact Us - DigiHigh Solutions',
  description: 'Get in touch with DigiHigh Solutions for expert digital marketing, web development, and AI-powered content services. Call us at +91 87628 33812 or fill out our contact form.',
  alternates: {
    canonical: 'https://digihighsolutions.com/contact',
  },
};

export default function ContactPage() {
  const whatsappNumber = '918762833812';
  const whatsappMessage = 'Hi, I would like to discuss my project with DigiHigh Solutions.';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111]">
      <Navbar />
      {/* Hero Section */}
      <section className="pt-36 pb-20 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] relative overflow-hidden border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
            [ START YOUR PROJECT ]
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 text-[#111111]">
            Get In Touch
          </h1>
          <p className="text-xl text-[#52525B] max-w-2xl mx-auto leading-relaxed font-light">
            Ready to transform your digital presence? Let's discuss how we can help your business grow.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white border border-[#E4E4E7] rounded-3xl p-8 md:p-12 shadow-sm">
              <h2 className="text-3xl font-black text-[#111111] mb-4">Send Us a Message</h2>
              <p className="text-[#52525B] mb-8 text-sm font-light">
                Fill out the form below and our team will get back to you shortly.
              </p>
              <Suspense fallback={<div className="animate-pulse space-y-6">
                <div className="h-12 bg-slate-100 rounded-xl"></div>
                <div className="h-12 bg-slate-100 rounded-xl"></div>
                <div className="h-12 bg-slate-100 rounded-xl"></div>
                <div className="h-32 bg-slate-100 rounded-xl"></div>
              </div>}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-black text-[#111111] mb-4">Contact Information</h2>
                <p className="text-[#52525B] text-sm font-light">
                  Prefer to reach out directly? Connect with us through any of these channels.
                </p>
              </div>

              {/* Phone */}
              <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 hover:border-[#111111] transition-all duration-300 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E4E4E7] rounded-xl flex items-center justify-center text-[#E85D3F]">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111111] mb-1">Phone</h3>
                    <a href="tel:918762833812" className="text-[#E85D3F] hover:underline font-bold text-lg font-mono">
                      +91 87628 33812
                    </a>
                    <p className="text-sm text-[#52525B] mt-1 font-mono">Available 24/7 (IST)</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 hover:border-[#111111] transition-all duration-300 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E4E4E7] rounded-xl flex items-center justify-center text-[#E85D3F]">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111111] mb-1">Email</h3>
                    <a href="mailto:info@digihighsolutions.com" className="text-[#E85D3F] hover:underline font-medium">
                      info@digihighsolutions.com
                    </a>
                    <p className="text-sm text-[#52525B] mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-[#16A34A] text-white rounded-2xl shadow-md p-6 hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#16A34A]">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">WhatsApp</h3>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-white hover:underline font-medium"
                    >
                      Chat with us on WhatsApp
                      <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                    <p className="text-sm text-green-100 mt-1">Get instant responses to your queries</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#111111] mb-4">Business Hours</h3>
                <div className="space-y-2 text-[#52525B] text-sm">
                  <div className="flex justify-between">
                    <span>Monday - Sunday</span>
                    <span className="font-medium text-emerald-600">24/7 (Open All Days)</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-4">* All times are in Indian Standard Time (IST) - Our team is available 24/7 for client support and inquiries.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
