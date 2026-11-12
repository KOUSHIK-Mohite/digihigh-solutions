'use client';

export default function PageAmbientBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden will-change-auto">
      {/* Layer 1 — Crisp Architectural Graph-Paper Grid */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(17, 17, 17, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(17, 17, 17, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Layer 2 — Lightweight Static GPU-Friendly Radial Gradient Auras */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-[#E85D3F]/10 via-[#FDBA74]/10 to-transparent rounded-full pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] bg-gradient-to-br from-[#F59E0B]/10 via-[#FCD34D]/8 to-transparent rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#0D9488]/8 via-[#38BDF8]/8 to-transparent rounded-full pointer-events-none" />
    </div>
  );
}
