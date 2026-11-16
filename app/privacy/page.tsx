import type { Metadata } from 'next';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy - DigiHigh Solutions',
  description: 'Privacy Policy for DigiHigh Solutions, Bengaluru, Karnataka. Learn how we collect, use, and protect your personal data when you use our digital marketing and web development services.',
  alternates: {
    canonical: 'https://digihighsolutions.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111]">
      <Navbar />

      {/* Header */}
      <section className="pt-36 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
            [ LEGAL & COMPLIANCE ]
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 text-[#111111]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#52525B] font-mono">
            Last updated: November 16, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm space-y-8 text-[#52525B] leading-relaxed">
          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">1. Introduction</h2>
            <p>
              DigiHigh Solutions ("we", "our", or "us"), based in Bengaluru, Karnataka, India, respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (digihighsolutions.com), inquire about our services, or engage with us for digital marketing, SEO, social media management, and web development.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              We may collect personal identification information from you in various ways, including when you fill out contact forms, request proposals, subscribe to newsletters, or communicate with us via email or WhatsApp (+91 87628 33812). This information may include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Full name, company name, and job title.</li>
              <li>Contact information including email address and phone number.</li>
              <li>Project scope, budget details, and business requirements submitted via our inquiry forms.</li>
              <li>Technical data including IP address, browser type, device info, and usage analytics collected via standard web cookies.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">3. How We Use Your Information</h2>
            <p className="mb-3">
              We use the collected information for legitimate business purposes, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing, operating, and maintaining our digital marketing and web development services.</li>
              <li>Responding to inquiries, scheduling consultations, and sending project proposals.</li>
              <li>Communicating via phone, email, or WhatsApp regarding updates, campaign reports, and client support.</li>
              <li>Improving our website performance, user experience, and service offerings.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">4. Data Storage & Third-Party Services</h2>
            <p>
              Inquiry submissions and client data are securely processed and stored using trusted infrastructure providers including Supabase and Web3Forms. We do not sell, trade, or rent your personal identification information to third parties. Data is retained only as long as necessary to fulfill the purposes outlined in this policy or comply with legal obligations.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">5. WhatsApp & Electronic Communication</h2>
            <p>
              By providing your phone number and contacting us, you explicitly consent to receive business communications, project updates, and consultation follow-ups via phone calls, email, and WhatsApp messaging from DigiHigh Solutions. You may opt out of promotional communications at any time.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">6. Your Data Protection Rights</h2>
            <p>
              Depending on your jurisdiction, you have the right to access, update, or request deletion of your personal data held by us. To exercise these rights, please contact us at info@digihighsolutions.com.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">7. Contact Us</h2>
            <p className="mb-2">
              If you have any questions or concerns regarding this Privacy Policy, please contact us at:
            </p>
            <p className="font-bold text-[#111111]">DigiHigh Solutions</p>
            <p>Bengaluru, Karnataka, India</p>
            <p>Email: <a href="mailto:info@digihighsolutions.com" className="text-[#E85D3F] hover:underline font-medium">info@digihighsolutions.com</a></p>
            <p>Phone: <a href="tel:918762833812" className="text-[#E85D3F] hover:underline font-medium">+91 87628 33812</a></p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
