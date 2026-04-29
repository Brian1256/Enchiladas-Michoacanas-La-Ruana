'use client';

import { useEffect, useState } from 'react';

export default function TopBar() {
  const [status, setStatus] = useState({ text: 'Open Now • Closes 6:30 PM', closed: false });

  useEffect(() => {
    function update() {
      const now = new Date();
      const day = now.getDay(); // 0=Sun,1=Mon
      const total = now.getHours() * 60 + now.getMinutes();
      const open = 9 * 60;
      const close = 18 * 60 + 30;

      if (day === 1) {
        setStatus({ text: 'Closed Today • Open Tuesday 9:00 AM', closed: true });
      } else if (total >= open && total < close) {
        setStatus({ text: 'Open Now • Closes 6:30 PM', closed: false });
      } else {
        setStatus({ text: 'Closed Now • Open at 9:00 AM', closed: true });
      }
    }
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        background: status.closed ? '#1a1a1a' : 'var(--orange)',
        color: status.closed ? 'var(--cream)' : 'var(--black)',
        borderBottom: status.closed ? '1px solid rgba(250,246,238,0.1)' : 'none',
        padding: '8px 20px',
        textAlign: 'center',
        fontSize: 13,
        letterSpacing: '0.5px',
        fontWeight: 700,
      }}
    >
      <span
        className="pulse-dot"
        style={{ background: status.closed ? 'var(--logo-red)' : 'var(--black)' }}
      />
      {status.text}
    </div>
  );
}
