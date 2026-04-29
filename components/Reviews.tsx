const REVIEWS = [
  {
    text: 'This place made me cry. The enchiladas were exactly the same way my mom would make them. The place is small but cozy. I will definitely be coming back.',
    name: 'Janet S.',
    meta: 'Compton, CA',
    initial: 'J',
    color: 'var(--logo-teal)',
    topColor: 'var(--logo-teal)',
  },
  {
    text: 'Wowwww wow wow everything was so tasteful and everyone was so kind and friendly. Little bit of line but it was very much worth the wait.',
    name: 'Hussein S.',
    meta: 'Bellflower, CA',
    initial: 'H',
    color: 'var(--logo-red)',
    topColor: 'var(--logo-red)',
  },
  {
    text: 'Want a taste of Mexico? Come visit them and taste the quality in their food! I had the chilaquiles with avocado. Soooo delicious! The service was great and fast!',
    name: 'Kino M.',
    meta: 'Santa Fe Springs, CA',
    initial: 'K',
    color: 'var(--logo-green)',
    topColor: 'var(--logo-green)',
  },
  {
    text: 'I love this place. We come here at least once a month. You should get the chilaquiles on the weekends. Fire!',
    name: 'Nic F.',
    meta: 'Bellflower, CA',
    initial: 'N',
    color: 'var(--logo-blue)',
    topColor: 'var(--logo-blue)',
  },
  {
    text: 'It\'s worth the wait! The food is freshly made. The cook came out and apologized for the wait but explained that everything is made from scratch as you place the order.',
    name: 'Carmen L.',
    meta: 'Pico Rivera, CA',
    initial: 'C',
    color: 'var(--logo-yellow)',
    topColor: 'var(--logo-yellow)',
  },
  {
    text: 'We drove from North Hollywood just for these enchiladas & definitely worth the drive & wait. The food is authentic, amazing sazón, affordable prices and friendly staff.',
    name: 'Johanna M.',
    meta: 'North Hollywood, CA',
    initial: 'J',
    color: 'var(--logo-teal)',
    topColor: 'var(--logo-teal)',
  },
];

export default function Reviews() {
  return (
    <section style={{ background: 'var(--black)', padding: 'clamp(56px, 10vw, 96px) 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="section-header">
          <span className="section-eyebrow">LO QUE DICEN</span>
          <h2 className="section-h2">Customer Reviews</h2>
        </div>

        <div style={{ textAlign: 'center', marginBottom: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', gap: 4, fontSize: 32, color: 'var(--logo-yellow)' }}>★★★★★</div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 600, color: 'var(--cream)' }}>
            <strong style={{ fontSize: 36, color: 'var(--orange)' }}>4.5</strong> out of 5 stars
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="reviews-grid">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              style={{
                background: 'var(--black-card)',
                padding: 32,
                borderRadius: 8,
                position: 'relative',
                border: '1px solid rgba(250,246,238,0.05)',
                borderTop: `3px solid ${r.topColor}`,
                transition: 'all 0.3s',
              }}
            >
              <div style={{
                position: 'absolute',
                top: 8,
                right: 24,
                fontFamily: 'Fraunces, serif',
                fontSize: 90,
                color: 'var(--orange)',
                opacity: 0.2,
                lineHeight: 1,
              }}>&quot;</div>

              <div style={{ display: 'flex', gap: 2, color: 'var(--logo-yellow)', marginBottom: 16, fontSize: 16 }}>★★★★★</div>

              <p style={{ fontFamily: 'Fraunces, serif', fontSize: 17, fontStyle: 'italic', lineHeight: 1.65, color: 'var(--cream)', marginBottom: 24, position: 'relative' }}>
                {r.text}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background: r.color,
                  color: 'var(--black)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 17,
                  fontFamily: 'Fraunces, serif',
                }}>
                  {r.initial}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--cream)' }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(250,246,238,0.5)' }}>{r.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) { .reviews-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1000px) { .reviews-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </section>
  );
}
