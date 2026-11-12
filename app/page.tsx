import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesArc from './components/ServicesArc';
import Philosophy from './components/Philosophy';
import WhyUs from './components/WhyUs';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import Link from 'next/link';

export default function Home() {
  const pillars = [
    { number: '01', title: 'Bold Ideas', desc: 'Uncompromising creative concepts that cut through the noise.' },
    { number: '02', title: 'Human Stories', desc: 'Narratives engineered to build genuine emotional connections.' },
    { number: '03', title: 'Insight-Led Strategy', desc: 'Data-backed performance marketing and continuous optimization.' },
    { number: '04', title: 'Seamless Presence', desc: 'Lightning-fast Next.js web architectures and pristine UI/UX.' },
    { number: '05', title: '24/7 Execution', desc: 'Round-the-clock IST support ensuring your brand never sleeps.' },
  ];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FAF9F6] text-[#111111]">
      <Navbar />
      <Hero />

      {/* Meaningful Services & Support Ticker */}
      <div className="py-4 bg-[#111111] text-white overflow-hidden whitespace-nowrap border-y border-[#E4E4E7]">
        <div className="inline-block animate-marquee text-xs font-mono font-bold tracking-widest text-[#FAF9F6]">
          SOCIAL MEDIA MANAGEMENT &nbsp;&bull;&nbsp; DIGITAL MARKETING & ADS &nbsp;&bull;&nbsp; SEO & KEYWORD OPTIMIZATION &nbsp;&bull;&nbsp; AI-POWERED CONTENT CREATION &nbsp;&bull;&nbsp; WEBSITE DEVELOPMENT &nbsp;&bull;&nbsp; 24/7 IST SUPPORT &nbsp;&bull;&nbsp;
        </div>
      </div>

      <ServicesArc />

      {/* 5 Capability Pillars Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
              [ CORE PILLARS ]
            </span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]">
              Engineered for <span className="italic font-serif text-[#E85D3F]">Excellence</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="bg-white border border-[#E4E4E7] rounded-3xl p-7 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-2xl font-black font-mono text-[#E85D3F] mb-4 block">
                    {pillar.number}
                  </span>
                  <h3 className="text-xl font-bold text-[#111111] mb-2">{pillar.title}</h3>
                  <p className="text-[#52525B] text-sm leading-relaxed font-light">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <Philosophy />
      <Portfolio />

      {/* Closing CTA Banner */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#E4E4E7] rounded-3xl p-10 sm:p-20 shadow-xl text-center space-y-8">
            <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold">
              [ READY TO MOVE ]
            </span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]">
              Ready to elevate your <span className="italic font-serif text-[#E85D3F]">brand</span>?
            </h2>
            <p className="text-lg text-[#52525B] max-w-2xl mx-auto font-light">
              Share a brief and we'll start shaping your next digital move. Available 24/7 in IST for initial consultations.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-10 py-5 text-lg font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>LET'S TALK &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
