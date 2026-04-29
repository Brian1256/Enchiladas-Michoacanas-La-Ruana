'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--black)',
      color: 'var(--cream)',
      padding: 'clamp(48px, 8vw, 72px) 20px 40px',
      textAlign: 'center',
      position: 'relative',
    }}>
      <div className="rainbow-bar" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <Image
        src="/uploads/logo-1777425584863.jpeg"
        alt="La Ruana logo"
        width={120}
        height={120}
        style={{
          borderRadius: '50%',
          margin: '0 auto 24px',
          display: 'block',
          boxShadow: '0 0 0 4px var(--orange), 0 8px 28px rgba(242,106,31,0.3)',
          objectFit: 'contain',
        }}
      />

      <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.025em' }}>
        Enchiladas Michoacanas La Ruana
      </h3>
      <p style={{ fontFamily: 'Fraunces, serif', fontStyle: 'italic', color: 'var(--orange)', fontSize: 18, marginBottom: 36 }}>
        Auténtico Sabor Mexicano
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 40 }}>
        <SocialLink href="https://www.instagram.com/enchiladaslaruana/" label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20}><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"/></svg>
        </SocialLink>
        <SocialLink href="#" label="TikTok">
          <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>
        </SocialLink>
      </div>

      <div style={{ width: 60, height: 1, background: 'rgba(250,246,238,0.2)', margin: '0 auto 24px' }} />
      <p style={{ fontSize: 13, color: 'rgba(250,246,238,0.4)' }}>
        9260 Alondra Blvd, Bellflower, CA 90706 • © 2026 La Ruana
      </p>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        width: 50,
        height: 50,
        borderRadius: '50%',
        background: 'var(--black-card)',
        border: '1.5px solid rgba(250,246,238,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--cream)',
        textDecoration: 'none',
        transition: 'all 0.25s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--orange)';
        e.currentTarget.style.borderColor = 'var(--orange)';
        e.currentTarget.style.color = 'var(--black)';
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'var(--black-card)';
        e.currentTarget.style.borderColor = 'rgba(250,246,238,0.15)';
        e.currentTarget.style.color = 'var(--cream)';
        e.currentTarget.style.transform = 'none';
      }}
    >
      {children}
    </a>
  );
}
