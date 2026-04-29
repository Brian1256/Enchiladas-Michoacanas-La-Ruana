import Image from 'next/image';

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--black-soft)', position: 'relative', overflow: 'hidden', padding: 'clamp(56px, 10vw, 96px) 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 48,
          alignItems: 'center',
        }} className="about-grid">
          {/* Image */}
          <div style={{
            position: 'relative',
            aspectRatio: '4/5',
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 30px 80px var(--shadow-deep)',
          }}>
            <Image
              src="/uploads/inside2 .jpg"
              alt="Inside La Ruana restaurant"
              fill
              style={{ objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              bottom: -24,
              right: -24,
              background: 'var(--orange)',
              color: 'var(--black)',
              width: 140,
              height: 140,
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Fraunces, serif',
              fontStyle: 'italic',
              fontWeight: 700,
              textAlign: 'center',
              fontSize: 13,
              lineHeight: 1.2,
              transform: 'rotate(-8deg)',
              boxShadow: '0 12px 32px rgba(242,106,31,0.5)',
              border: '4px solid var(--black-soft)',
            }} className="about-badge">
              <span>Auténtico</span>
              <strong style={{ display: 'block', fontSize: 30, fontStyle: 'normal', fontWeight: 900, lineHeight: 1, margin: '4px 0', letterSpacing: '-0.02em' }}>
                Sabor
              </strong>
              <span>Mexicano</span>
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="color-bar">
              <span /><span /><span /><span /><span />
            </div>
            <span style={{ display: 'inline-block', color: 'var(--orange)', fontSize: 14, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 16 }}>NUESTRA HISTORIA</span>
            <h2 className="section-h2" style={{ marginTop: 14 }}>
              From <em>Michoacán</em> to your table.
            </h2>
            <p style={{ fontSize: 17, color: 'rgba(250,246,238,0.8)', marginBottom: 18, lineHeight: 1.75 }}>
              La Ruana brings the rich, soulful flavors of Michoacán — the land of carnitas, corundas, and our beloved enchiladas — to the heart of Bellflower. Every plate is made with the same care our families have passed down for generations.
            </p>
            <p style={{ fontSize: 17, color: 'rgba(250,246,238,0.8)', marginBottom: 18, lineHeight: 1.75 }}>
              Walk in for a hot meal, call in for pickup, or order delivery. Whatever you choose, you&apos;ll taste the difference real Mexican cooking makes.
            </p>
            <div style={{
              fontFamily: 'Fraunces, serif',
              fontStyle: 'italic',
              fontSize: 22,
              color: 'var(--orange)',
              marginTop: 28,
              paddingTop: 28,
              borderTop: '1px solid rgba(242,106,31,0.3)',
            }}>
              Bienvenidos a casa
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .about-badge { width: 110px !important; height: 110px !important; font-size: 11px !important; bottom: -16px !important; right: -12px !important; }
          .about-badge strong { font-size: 22px !important; }
        }
        @media (min-width: 768px) {
          .about-grid { grid-template-columns: 1fr 1fr !important; gap: 72px !important; }
        }
      `}</style>
    </section>
  );
}
