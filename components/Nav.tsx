'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Nav() {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      background: 'rgba(14,14,14,0.92)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderBottom: '1px solid rgba(242,106,31,0.2)',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 100,
    }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'var(--cream)' }}>
        <Image
          src="/uploads/logo-1777425584863.jpeg"
          alt="Enchiladas Michoacanas La Ruana logo"
          width={52}
          height={52}
          style={{ borderRadius: '50%', objectFit: 'contain', boxShadow: '0 0 0 2px var(--orange)' }}
        />
      </Link>

      <ul style={{ display: 'none', gap: 32, listStyle: 'none' }} className="nav-links-desktop">
        {[['About', 'about'], ['Menu', 'menu'], ['Order', 'order'], ['Visit', 'location']].map(([label, id]) => (
          <li key={label}>
            <Link
              href={`#${id}`}
              style={{ textDecoration: 'none', color: 'var(--cream)', fontWeight: 500, fontSize: 14, letterSpacing: '0.02em', transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--orange)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--cream)')}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <style>{`
        @media (min-width: 900px) { .nav-links-desktop { display: flex !important; } }
      `}</style>
    </nav>
  );
}
