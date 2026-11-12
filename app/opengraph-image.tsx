import { ImageResponse } from 'next/og';

export const alt = 'DigiHigh Solutions - Digital Marketing & Technology Agency';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#FAF9F6',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px',
          fontFamily: 'sans-serif',
          color: '#111111',
          border: '4px solid #E4E4E7',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 28, fontWeight: 900, fontFamily: 'monospace', display: 'flex' }}>
            DigiHigh<span style={{ color: '#E85D3F' }}>.</span>
          </div>
          <div style={{ display: 'flex', fontSize: 14, fontFamily: 'monospace', color: '#52525B', background: '#FFFFFF', padding: '8px 16px', borderRadius: 999, border: '1px solid #E4E4E7' }}>
            BENGALURU &bull; 24/7 IST
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '900px' }}>
          <div style={{ display: 'flex', fontSize: 14, fontFamily: 'monospace', fontWeight: 700, color: '#E85D3F', background: '#FFF5F2', padding: '6px 14px', borderRadius: 999, border: '1px solid #FED7AA' }}>
            CREATIVE DIGITAL MARKETING & WEB STUDIO
          </div>
          <h1 style={{ fontSize: 64, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0, display: 'flex', flexDirection: 'column' }}>
            <span>BRANDS IN MOTION.</span>
            <span style={{ fontStyle: 'italic', fontFamily: 'serif', color: '#E85D3F', fontWeight: 400 }}>Built to Connect & Grow.</span>
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          {['Social Media', 'Digital Marketing', 'SEO & Keywords', 'AI Content', 'Website Dev'].map((s, i) => (
            <div key={i} style={{ display: 'flex', fontSize: 12, fontFamily: 'monospace', background: '#FFFFFF', padding: '10px 16px', borderRadius: 12, border: '1px solid #E4E4E7', fontWeight: 600, color: '#52525B' }}>
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
