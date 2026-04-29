import Link from 'next/link';

export default function MobileBar() {
  return (
    <>
      <div style={{
        position: 'fixed',
        bottom: 0, left: 0, right: 0,
        background: 'var(--black)',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        zIndex: 100,
        boxShadow: '0 -4px 24px rgba(0,0,0,0.5)',
      }} className="mobile-bar">
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 3,
          background: 'linear-gradient(90deg, var(--logo-teal), var(--logo-yellow), var(--logo-red), var(--logo-green), var(--logo-blue))',
        }} />
        <a href="tel:5627359542" style={barLink}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
          Call
        </a>
        <a href="https://maps.google.com/?q=9260+Alondra+Blvd+Bellflower+CA+90706" target="_blank" rel="noopener noreferrer" style={barLink}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          Map
        </a>
        <Link href="#menu" style={barLink}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22}><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          Menu
        </Link>
        <Link href="#order" style={{ ...barLink, background: 'var(--orange)', color: 'var(--black)' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
          Order
        </Link>
      </div>
      <style>{`
        @media (min-width: 900px) { .mobile-bar { display: none !important; } }
      `}</style>
    </>
  );
}

const barLink: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  padding: '12px 4px',
  textDecoration: 'none',
  color: 'var(--cream)',
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  transition: 'all 0.2s',
  position: 'relative',
};
