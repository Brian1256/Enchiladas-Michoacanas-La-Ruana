import Image from 'next/image';

const PHOTOS = [
  { src: '/uploads/Enchiladas Michoacanas.jpeg', alt: 'Enchiladas Michoacanas' },
  { src: '/uploads/Chilaquiles .jpeg', alt: 'Chilaquiles con Huevo' },
  { src: '/uploads/inside3.jpg', alt: 'Restaurant interior' },
  { src: '/uploads/frontofstore.jpg', alt: 'Restaurant storefront' },
  { src: '/uploads/aporreadillo.jpeg', alt: 'Aporreadillo' },
  { src: '/uploads/Enchiladas Con Cecina.jpg', alt: 'Enchiladas Con Cecina' },
  { src: '/uploads/insidestroe1.jpg', alt: 'Dining area' },
];

export default function Gallery() {
  return (
    <section style={{ background: 'var(--black-soft)', padding: 'clamp(56px, 10vw, 96px) 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="section-header">
          <span className="section-eyebrow">GALERÍA</span>
          <h2 className="section-h2">A little taste, <em>visually.</em></h2>
        </div>

        <div className="gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
        }}>
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              className={`gallery-item gallery-item-${i}`}
              style={{
                overflow: 'hidden',
                borderRadius: 6,
                position: 'relative',
                cursor: 'pointer',
                background: 'var(--black)',
                aspectRatio: '1',
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                style={{
                  objectFit: 'cover',
                  transition: 'transform 0.6s, filter 0.4s',
                  filter: 'saturate(1.1)',
                }}
                className="gallery-img"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(4, 1fr) !important;
            grid-template-rows: repeat(2, 220px);
            gap: 16px !important;
          }
          .gallery-item { aspect-ratio: auto !important; height: 100%; }
          .gallery-item-0 { grid-column: span 2; grid-row: span 2; }
          .gallery-item-3 { grid-row: span 2; }
        }
        .gallery-item:hover .gallery-img {
          transform: scale(1.08) !important;
          filter: saturate(1.3) !important;
        }
      `}</style>
    </section>
  );
}
