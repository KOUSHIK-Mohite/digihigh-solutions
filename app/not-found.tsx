import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Page Not Found - DigiHigh Solutions',
  description: 'The page you are looking for does not exist or has been moved.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] flex flex-col justify-between">
      <Navbar />
      <div className="flex-grow flex items-center justify-center px-4 py-32">
        <div className="max-w-md mx-auto text-center space-y-6 bg-white border border-[#E4E4E7] p-10 rounded-3xl shadow-xl">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold block">
            [ 404 ERROR ]
          </span>
          <h1 className="text-5xl font-black text-[#111111]">Page Not Found</h1>
          <p className="text-[#52525B] text-base font-light">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg transition-all"
            >
              RETURN HOME &rarr;
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
