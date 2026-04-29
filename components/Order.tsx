'use client';

import { useState } from 'react';

const APPS = [
  { name: 'Seamless', time: 'Ready in 15 min', color: 'var(--logo-teal)', href: 'https://www.seamless.com/menu/enchiladas-michoacanas-la-ruana-9260-alondra-blvd-bellflower/12280120?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&pickup=true&rwg_token=AFd1xnGVlqPFrSpoIFwYbYe9sK9wB5yZSTNNEd9YBHqpyY7rSnmFn3mxGhGMJYbd8EpLSE8Gz2nSKwTXrmNgPFldRjkjCrkvOg%3D%3D' },
  { name: 'Grubhub', time: 'Ready in 15 min', color: 'var(--logo-yellow)', href: 'https://www.grubhub.com/restaurant/enchiladas-michoacanas-la-ruana-9260-alondra-blvd-bellflower/12280120?utm_source=google&utm_medium=organic&utm_campaign=place-action-link&pickup=true&rwg_token=AFd1xnEnCi7jTI7Q5-17dAkPyjj6AfKgjk9h6ai0uyjTD5RO4RduLwri4BtU5SiIi7AhvwJdYZNn3tJBisJFE-CcqUy-_Mp0lg%3D%3D' },
  { name: 'Uber Eats', time: 'Ready in 8–23 min', color: 'var(--logo-green)', href: 'https://www.ubereats.com/store/enchiladas-michoacanas-la-ruana/FG-ZNyWuSrOhh_4bUuzTMA?diningMode=PICKUP&utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas&rwg_token=AFd1xnEp3Lqu_2TXyeP1-8rXAgfBV4xhkWTh3WpAKqL5oFpsxkz4_J6zruDLJX-0DzmWE3SlikD7PXYIKr6OxNnfh0cVml0-Zw%3D%3D' },
  { name: 'Postmates', time: 'Ready in 8–23 min', color: 'var(--logo-blue)', href: 'https://www.postmates.com/store/enchiladas-michoacanas-la-ruana/FG-ZNyWuSrOhh_4bUuzTMA?diningMode=PICKUP&utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas' },
];

export default function Order() {
  const [hoveredApp, setHoveredApp] = useState<number | null>(null);

  return (
    <section id="order" style={{
      background: 'var(--logo-yellow)',
      color: 'var(--black)',
      padding: 'clamp(56px, 10vw, 96px) 20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 4,
        background: 'linear-gradient(90deg, var(--logo-teal), var(--logo-yellow), var(--logo-red), var(--logo-green), var(--logo-blue))',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="section-header">
          <span className="section-eyebrow" style={{ color: 'var(--black)' }}>
            PIDE EN LÍNEA
            <style>{`.section-eyebrow::before, .section-eyebrow::after { background: var(--black) !important; }`}</style>
          </span>
          <h2 className="section-h2" style={{ color: 'var(--black)' }}>
            Order in. <em style={{ color: 'var(--orange-deep)' }}>We deliver.</em>
          </h2>
          <p className="section-sub" style={{ color: 'rgba(14,14,14,0.75)' }}>
            Pick up in 15–25 minutes, or get it brought to your door through your favorite delivery app.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginTop: 56,
        }}>
          {APPS.map((app, i) => (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredApp(i)}
              onMouseLeave={() => setHoveredApp(null)}
              style={{
                background: 'var(--black)',
                color: 'var(--cream)',
                borderRadius: 12,
                padding: 28,
                textDecoration: 'none',
                transition: 'all 0.25s',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                position: 'relative',
                overflow: 'hidden',
                transform: hoveredApp === i ? 'translateY(-4px)' : 'none',
                boxShadow: hoveredApp === i ? '0 12px 32px rgba(0,0,0,0.4)' : 'none',
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '100%',
                height: 3,
                background: app.color,
                transform: hoveredApp === i ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: 'left',
                transition: 'transform 0.3s',
              }} />
              <span style={{ fontSize: 11, color: 'var(--orange)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {app.time}
              </span>
              <span style={{ fontFamily: 'Fraunces, serif', fontSize: 24, fontWeight: 700, letterSpacing: '-0.01em' }}>
                {app.name}
              </span>
              <span style={{ fontSize: 13, color: 'rgba(250,246,238,0.45)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                Order now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </span>
            </a>
          ))}
        </div>

        <div style={{
          marginTop: 48,
          padding: 36,
          background: 'var(--black)',
          borderRadius: 12,
          textAlign: 'center',
          color: 'var(--cream)',
        }}>
          <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
            Or call us directly
          </h3>
          <p style={{ marginBottom: 20, opacity: 0.7 }}>
            Talk to us. We&apos;ll have it ready when you arrive.
          </p>
          <a
            href="tel:5627359542"
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 36,
              fontWeight: 800,
              color: 'var(--orange)',
              textDecoration: 'none',
              letterSpacing: '-0.02em',
            }}
          >
            (562) 735-9542
          </a>
        </div>
      </div>
    </section>
  );
}
