import type { Metadata } from 'next';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Terms & Conditions - DigiHigh Solutions',
  description: 'Terms and Conditions for DigiHigh Solutions, Bengaluru. Read our service agreements, payment milestones, intellectual property rights, and client responsibilities.',
  alternates: {
    canonical: 'https://digihighsolutions.com/terms',
  },
};

export default function TermsPage() {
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
            Terms & Conditions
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
            <h2 className="text-2xl font-black text-[#111111] mb-3">1. Agreement to Terms</h2>
            <p>
              These Terms & Conditions constitute a legally binding agreement made between you and DigiHigh Solutions ("we", "our", or "us"), concerning your access to and use of our website and digital marketing, web development, SEO, and content creation services. By engaging our services, you agree to be bound by these terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">2. Scope of Services</h2>
            <p>
              DigiHigh Solutions provides professional digital agency services including but not limited to social media management, paid advertising campaigns, technical SEO, content production, and custom Next.js website development. The exact scope, deliverables, timelines, and pricing for any project will be outlined in a formal project proposal or statement of work (SOW) agreed upon by both parties.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">3. Client Responsibilities</h2>
            <p>
              To ensure timely project delivery and campaign success, clients agree to provide necessary brand assets, content, access credentials, feedback, and approvals in a prompt manner. Delays in client feedback or approvals may result in adjusted project timelines.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">4. Payment Terms</h2>
            <p>
              Payment schedules, milestones, and invoicing terms are specified in the respective project proposal or contract. Unless otherwise agreed in writing, advance retainers or milestone payments are strictly non-refundable once work has commenced. Failure to pay overdue invoices may result in suspension of services or website hosting.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">5. Intellectual Property Rights</h2>
            <p>
              Upon final payment of all project fees, ownership of bespoke deliverables created specifically for the client (such as custom website code and final graphic designs) is transferred to the client. DigiHigh Solutions retains the right to showcase completed works in our portfolio and marketing materials unless a formal non-disclosure agreement (NDA) restricts us from doing so.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">6. Limitation of Liability</h2>
            <p>
              DigiHigh Solutions shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services, third-party platform algorithm updates (e.g., search engine or social media algorithm changes), or hosting downtime beyond our reasonable control.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">7. Governing Law & Jurisdiction</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India. Any legal disputes arising in connection with these terms or our services shall be subject to the exclusive jurisdiction of the courts located in Bengaluru, Karnataka, India.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-[#111111] mb-3">8. Contact Information</h2>
            <p className="mb-2">
              For any inquiries regarding these Terms & Conditions, please contact us at:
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
