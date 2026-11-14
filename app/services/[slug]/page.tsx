import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getServiceBySlug, getAllServiceSlugs } from '@/app/data/services';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { ReactElement } from 'react';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} - DigiHigh Solutions`,
    description: service.shortDescription,
    alternates: {
      canonical: `https://digihighsolutions.com/services/${slug}`,
    },
  };
}

const iconMap: { [key: string]: ReactElement } = {
  chat: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
    </svg>
  ),
  chart: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  search: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  lightbulb: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  code: (
    <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
};

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const whatsappNumber = '918762833812';
  const whatsappMessage = `Hi, I'm interested in learning more about your ${service.title} service.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] w-full max-w-full overflow-x-hidden">
      <Navbar />
      {/* Hero Section */}
      <section className="pt-36 pb-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] relative overflow-hidden border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-[#111111]">
              <div className="inline-block p-4 bg-white border border-[#E4E4E7] rounded-2xl text-[#E85D3F] mb-6 shadow-sm">
                {iconMap[service.icon]}
              </div>
              <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
                [ SPECIALIZED SERVICE ]
              </span>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 text-[#111111]">
                {service.title}
              </h1>
              <p className="text-xl text-[#52525B] mb-10 leading-relaxed max-w-3xl font-light">
                {service.shortDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="inline-flex items-center px-8 py-4 text-lg font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  REQUEST A QUOTE
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href="tel:918762833812"
                  className="inline-flex items-center px-8 py-4 text-lg font-bold text-[#111111] bg-white hover:bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl shadow-sm transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2 text-[#E85D3F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  CALL +91 87628 33812
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
            [ EXECUTIVE SUMMARY ]
          </span>
          <h2 className="text-3xl font-bold text-[#111111] mb-6">Overview</h2>
          <p className="text-lg text-[#52525B] leading-relaxed font-light">{service.detailedOverview}</p>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
              [ SCOPE OF WORK ]
            </span>
            <h2 className="text-4xl font-black text-[#111111] mb-4">What You Get</h2>
            <p className="text-xl text-[#52525B] font-light">Comprehensive deliverables tailored to your business needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.deliverables.map((deliverable, index) => (
              <div
                key={index}
                className="p-8 bg-white border border-[#E4E4E7] rounded-3xl hover:border-[#111111] transition-all duration-300 shadow-sm"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl flex items-center justify-center text-[#E85D3F] font-mono font-bold">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#111111] mt-1">{deliverable.title}</h3>
                </div>
                <p className="text-[#52525B] text-sm leading-relaxed font-light">{deliverable.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
              [ EXECUTION BLUEPRINT ]
            </span>
            <h2 className="text-4xl font-black text-[#111111] mb-4">Our Process</h2>
            <p className="text-xl text-[#52525B] font-light">A proven approach to delivering consistent results</p>
          </div>
          <div className="space-y-8">
            {service.process.map((step, index) => (
              <div key={index} className="flex flex-col md:flex-row items-start gap-6 bg-white border border-[#E4E4E7] p-8 rounded-3xl shadow-sm">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl flex items-center justify-center text-[#E85D3F] text-2xl font-black font-mono">
                    {step.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#111111] mb-3">{step.title}</h3>
                  <p className="text-[#52525B] leading-relaxed font-light">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block text-center font-bold">
            [ ROI & VALUE ]
          </span>
          <h2 className="text-3xl font-black text-[#111111] mb-8 text-center">Key Benefits</h2>
          <div className="space-y-4">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 rounded-2xl bg-[#FAF9F6] border border-[#E4E4E7]">
                <svg className="w-6 h-6 text-[#E85D3F] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <p className="text-[#111111] font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-[#E4E4E7] rounded-3xl p-8 md:p-12 shadow-xl text-center">
            <h2 className="text-3xl sm:text-4xl font-black text-[#111111] mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-[#52525B] mb-10 max-w-2xl mx-auto font-light">
              Let's discuss how we can help transform your business with {service.title.toLowerCase()}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href={`/contact?service=${service.slug}`}
                className="flex flex-col items-center justify-center p-6 bg-[#111111] text-white rounded-2xl shadow-md hover:bg-[#E85D3F] transition-all duration-300"
              >
                <svg className="w-8 h-8 mb-3 text-[#E85D3F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="font-bold text-base">Request Quote</span>
                <span className="text-xs text-zinc-400 mt-1">Get custom proposal</span>
              </Link>
              <a
                href="tel:918762833812"
                className="flex flex-col items-center justify-center p-6 bg-white border border-[#E4E4E7] rounded-2xl shadow-sm hover:bg-[#FAF9F6] transition-all duration-300"
              >
                <svg className="w-8 h-8 mb-3 text-[#E85D3F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="font-bold text-base text-[#111111]">Call Now</span>
                <span className="text-xs text-[#52525B] mt-1">+91 87628 33812</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 bg-[#16A34A] text-white rounded-2xl shadow-md hover:bg-[#15803D] transition-all duration-300"
              >
                <svg className="w-8 h-8 mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span className="font-bold text-base">WhatsApp</span>
                <span className="text-xs text-emerald-100 mt-1">Chat instantly</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
