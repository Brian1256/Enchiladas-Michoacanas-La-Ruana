'use client';

import { useEffect, useState } from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const HOURS = ['Closed', '9:00 AM – 6:30 PM', '9:00 AM – 6:30 PM', '9:00 AM – 6:30 PM', '9:00 AM – 6:30 PM', '9:00 AM – 6:30 PM', '9:00 AM – 6:30 PM'];

export default function Location() {
  const [todayIdx, setTodayIdx] = useState<number>(-1);

  useEffect(() => {
    // JS day: 0=Sun,1=Mon..6=Sat — map to Mon=0..Sun=6
    const jsDay = new Date().getDay();
    const mapped = jsDay === 0 ? 6 : jsDay - 1;
    setTodayIdx(mapped);
  }, []);

  return (
    <section id="location" style={{ background: 'var(--black-soft)', padding: 'clamp(56px, 10vw, 96px) 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="section-header">
          <span className="section-eyebrow">VISÍTANOS</span>
          <h2 className="section-h2">Visit Us</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }} className="location-grid">
          {/* Info column */}
          <div>
            <LocationDetail
              label="Address"
              iconBg="var(--logo-blue)"
              icon="📍"
            >
              <a
                href="https://maps.google.com/?q=9260+Alondra+Blvd+Bellflower+CA+90706"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--cream)', textDecoration: 'none', fontFamily: 'Fraunces, serif', fontSize: 19, fontWeight: 600, lineHeight: 1.4 }}
              >
                9260 Alondra Blvd<br />Bellflower, CA 90706
              </a>
            </LocationDetail>

            <LocationDetail label="Phone" iconBg="var(--logo-green)" icon="📞">
              <a href="tel:5627359542" style={{ color: 'var(--cream)', textDecoration: 'none', fontFamily: 'Fraunces, serif', fontSize: 19, fontWeight: 600 }}>
                (562) 735-9542
              </a>
            </LocationDetail>

            <LocationDetail label="Hours" iconBg="var(--logo-yellow)" icon="🕒">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '10px 24px', marginTop: 8 }}>
                {DAYS.map((day, i) => [
                  <span
                    key={`day-${i}`}
                    style={{
                      fontWeight: i === todayIdx ? 700 : 600,
                      fontSize: 15,
                      color: i === todayIdx ? 'var(--orange)' : 'var(--cream)',
                    }}
                  >
                    {day}
                    {i === todayIdx && (
                      <span style={{
                        fontSize: 10,
                        letterSpacing: '0.15em',
                        marginLeft: 6,
                        background: 'var(--orange)',
                        color: 'var(--black)',
                        padding: '2px 6px',
                        borderRadius: 3,
                      }}>
                        TODAY
                      </span>
                    )}
                  </span>,
                  <span
                    key={`time-${i}`}
                    style={{
                      fontFamily: 'Fraunces, serif',
                      fontSize: 15,
                      color: HOURS[i] === 'Closed' ? 'var(--logo-red)' : i === todayIdx ? 'var(--orange)' : 'rgba(250,246,238,0.7)',
                      fontWeight: i === todayIdx ? 700 : 400,
                    }}
                  >
                    {HOURS[i]}
                  </span>,
                ])}
              </div>
            </LocationDetail>
          </div>

          {/* Map */}
          <div style={{
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: '0 16px 48px var(--shadow-deep)',
            minHeight: 420,
            position: 'relative',
            border: '2px solid var(--orange)',
          }}>
            <iframe
              src="https://www.google.com/maps?q=9260+Alondra+Blvd+Bellflower+CA+90706&output=embed"
              loading="lazy"
              style={{ width: '100%', height: '100%', border: 0, minHeight: 420, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.7)' }}
              title="La Ruana location map"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .location-grid { grid-template-columns: 1fr 1fr !important; gap: 56px !important; }
        }
      `}</style>
    </section>
  );
}

function LocationDetail({ label, iconBg, icon, children }: {
  label: string;
  iconBg: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 18,
      padding: '22px 0',
      borderBottom: '1px solid rgba(250,246,238,0.08)',
    }}>
      <div style={{
        width: 46,
        height: 46,
        borderRadius: '50%',
        background: iconBg,
        color: 'var(--black)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 18,
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--orange)', fontWeight: 700, marginBottom: 6 }}>
          {label}
        </div>
        {children}
      </div>
    </div>
  );
}
