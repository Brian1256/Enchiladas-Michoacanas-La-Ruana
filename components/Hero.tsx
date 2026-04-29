import Link from 'next/link';

export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '92vh',
      display: 'flex',
      alignItems: 'center',
      padding: '80px 24px',
      overflow: 'hidden',
      background: '#0e0e0e',
    }}>
      {/* Rainbow top stripe */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 6,
        background: 'linear-gradient(90deg, var(--logo-teal) 0%, var(--logo-teal) 20%, var(--logo-yellow) 20%, var(--logo-yellow) 40%, var(--logo-red) 40%, var(--logo-red) 60%, var(--logo-green) 60%, var(--logo-green) 80%, var(--logo-blue) 80%, var(--logo-blue) 100%)',
        zIndex: 3,
      }} />

      {/* Food image — full width on mobile (very faded), right half on desktop */}
      <div className="hero-img-wrap" style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/uploads/spread.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }} />
        <div className="hero-img-fade-h" style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #0e0e0e 0%, rgba(14,14,14,0.92) 40%, rgba(14,14,14,0.3) 100%)',
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(14,14,14,0.6) 0%, transparent 25%, transparent 75%, rgba(14,14,14,0.9) 100%)',
        }} />
      </div>

      {/* Subtle noise texture overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        opacity: 0.03,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
        backgroundRepeat: 'repeat',
        backgroundSize: '200px',
      }} />

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 18px',
          background: 'rgba(242,106,31,0.12)',
          border: '1.5px solid var(--orange)',
          borderRadius: 999,
          color: 'var(--orange)',
          fontSize: 11,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontWeight: 700,
          marginBottom: 28,
          animation: 'fadeInUp 0.8s ease-out both',
        } as React.CSSProperties}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--orange)' }} />
          Bellflower, California
        </div>

        <h1 style={{
          fontFamily: 'Fraunces, serif',
          fontWeight: 900,
          fontSize: 'clamp(54px, 11vw, 140px)',
          lineHeight: 0.88,
          letterSpacing: '-0.045em',
          marginBottom: 16,
          animation: 'fadeInUp 0.9s ease-out 0.1s both',
        } as React.CSSProperties}>
          <span style={{ color: 'var(--logo-teal)' }}>L</span>
          <span style={{ color: 'var(--logo-red)' }}>A</span>
          {' '}
          <span style={{ color: 'var(--logo-yellow)' }}>R</span>
          <span style={{ color: 'var(--cream)' }}>U</span>
          <span style={{ color: 'var(--logo-green)' }}>A</span>
          <span style={{ color: 'var(--logo-blue)' }}>N</span>
          <span style={{ color: 'var(--cream)' }}>A</span>
          <em style={{
            display: 'block',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'var(--orange)',
            fontSize: '0.55em',
            marginTop: 8,
          }}>
            Auténtico Sabor Mexicano.
          </em>
        </h1>

        <p style={{
          fontSize: 'clamp(17px, 2vw, 21px)',
          color: 'var(--cream)',
          maxWidth: 520,
          margin: '32px 0 40px',
          opacity: 0.75,
          fontWeight: 400,
          animation: 'fadeInUp 0.9s ease-out 0.3s both',
        } as React.CSSProperties}>
          Traditional Michoacán-style enchiladas, chilaquiles, quesadillas, and more. Straight from our kitchen to your table since day one.
        </p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 14,
          animation: 'fadeInUp 0.9s ease-out 0.4s both',
        } as React.CSSProperties}>
          <Link href="#order" className="btn btn-primary">
            Order Online
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </Link>
          <Link href="#menu" className="btn btn-secondary">View Menu</Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: 11,
        letterSpacing: '0.3em',
        color: 'var(--orange)',
        fontWeight: 600,
        textTransform: 'uppercase',
        zIndex: 2,
        animation: 'bounce-y 2s infinite',
      } as React.CSSProperties}>
        Scroll ↓
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-y {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-6px); }
        }
        @media (min-width: 768px) {
          .hero-img-wrap { width: 48% !important; }
          .hero-img-fade-h { background: linear-gradient(to right, #0e0e0e 0%, rgba(14,14,14,0.75) 25%, rgba(14,14,14,0.1) 100%) !important; }
        }
      `}</style>
    </section>
  );
}
