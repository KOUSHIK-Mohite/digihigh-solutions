'use client';

export default function Philosophy() {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] text-[#0F172A] relative w-full max-w-full overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-xs uppercase tracking-widest text-[#2563EB] font-mono mb-3 block font-bold">
            [ HUMAN-FIRST PHILOSOPHY ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-8 leading-[1.08] text-[#0F172A]">
            Great digital work starts with{' '}
            <span className="italic font-serif text-[#2563EB]">
              empathy
            </span>
            .
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-light">
            We don’t just write code or run ad campaigns. We partner deeply with founders to understand the human heartbeat behind every venture, translating complex visions into magnetic digital realities.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md border border-slate-200 rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl">
          <blockquote className="relative z-10">
            <p className="text-xl sm:text-2xl font-medium text-slate-800 leading-relaxed mb-8 italic font-serif">
              "DigiHigh Solutions transformed how our brand connects with customers. Their blend of world-class web design and transparent marketing drove measurable growth and lasting engagement."
            </p>

            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-xl font-mono shadow-md">
                SJ
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0F172A]">Sarah Jenkins</h4>
                <p className="text-sm text-slate-500 font-mono">Founder & CEO, Lumina Tech</p>
              </div>
            </div>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
