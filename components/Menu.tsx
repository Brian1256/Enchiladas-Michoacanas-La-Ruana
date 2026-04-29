'use client';

import { useState } from 'react';
import Image from 'next/image';

const FEATURED_ITEMS = [
  {
    name: 'Enchiladas Michoacanas',
    desc: 'Savor enchiladas with your choice of chicken or steak, filled with cotija cheese and onions, served with seasoned potatoes.',
    img: '/uploads/Enchiladas Michoacanas.jpeg',
    badge: null,
  },
  {
    name: 'Enchiladas Con Cecina',
    desc: 'Carne seca.',
    img: '/uploads/Enchiladas Con Cecina.jpg',
    badge: null,
  },
  {
    name: 'Chilaquiles Rojos',
    desc: 'Tortilla chips smothered in a spicy tomato-based sauce.',
    img: '/uploads/Chilaquiles .jpeg',
    badge: null,
  },
  {
    name: 'Aporreadillo',
    desc: 'Shredded beef with scrambled eggs, onions, and tomatoes. A traditional Mexican breakfast served with rice, beans, and tortillas.',
    img: '/uploads/aporreadillo.jpeg',
    badge: null,
  },
  {
    name: 'Quesadilla Dorada',
    desc: 'Crispy grilled quesadilla filled with melted cheese and your choice of meat.',
    img: '/uploads/Quesadilla Dorada-1ad54ff4.jpeg',
    badge: null,
  },
  {
    name: 'Chavindeca',
    desc: 'Golden fried masa pastry topped with lettuce, tomato, fresh cheese, avocado slices, and pickled onions. A Michoacán specialty.',
    img: '/uploads/Chavindeca.jpeg',
    badge: null,
  },
];

const BADGE_COLORS = [
  'var(--logo-teal)',
  'var(--logo-red)',
  'var(--logo-yellow)',
  'var(--logo-green)',
  'var(--logo-blue)',
  'var(--logo-teal)',
];

const TABS = ['Best Sellers', 'Entrees', 'Kids', 'Desayuno', 'Drinks'] as const;
type Tab = typeof TABS[number];

const MENU_ITEMS: Record<Tab, { name: string; desc?: string }[]> = {
  'Best Sellers': [
    { name: 'Enchiladas Michoacanas', desc: 'Savor enchiladas with your choice of chicken or steak, filled with cotija cheese and onions, served with seasoned potatoes.' },
    { name: 'Enchiladas Verdes', desc: 'Corn tortillas filled with chicken, topped with tangy green sauce for a delightful Mexican experience.' },
    { name: 'Chilaquiles Rojos', desc: 'Tortilla chips smothered in a spicy tomato-based sauce.' },
  ],
  'Entrees': [
    { name: 'Enchiladas Michoacanas', desc: 'Savor enchiladas with your choice of chicken or steak, filled with cotija cheese and onions, served with seasoned potatoes.' },
    { name: 'Enchiladas Verdes', desc: 'Corn tortillas filled with chicken, topped with tangy green sauce for a delightful Mexican experience.' },
    { name: 'Enchiladas Con Cecina', desc: 'Carne seca.' },
    { name: 'Morisqueta', desc: 'Arroz blanco con frijoles y guisado de carne de puerco para un sabor auténtico.' },
    { name: 'Tacos De Carne Desebrada', desc: '4 tacos.' },
    { name: 'Burrito De Asada' },
    { name: 'Quesadilla Dorada' },
    { name: 'Chavindeca' },
    { name: 'Hamburguesa' },
    { name: 'Taco De Asada' },
    { name: 'Torta De Carne Desebrada', desc: 'Shredded beef in a flavorful Mexican-inspired dish.' },
    { name: 'Pork Gizado', desc: 'Comes with 3 handmade tortillas.' },
    { name: 'Flautas De Pollo', desc: '4 flautas.' },
    { name: 'Super Fries', desc: 'Con asada, guacamole, queso, y crema.' },
    { name: 'Quesadilla' },
  ],
  'Kids': [
    { name: 'Kids 3 Enchiladas', desc: 'Papas y pollo o bistec.' },
    { name: 'Small Kids Morisqueta', desc: 'Solo frijol y queso.' },
    { name: 'Kids 2 Flautas De Pollo', desc: 'Tender chicken wrapped in crispy tortillas, served with a side.' },
    { name: 'Kids 2 Tacos De Carne Desebrada', desc: 'Tender shredded beef in a crispy taco shell.' },
    { name: 'Orden De Papas' },
  ],
  'Desayuno': [
    { name: 'Chilaquiles Verdes', desc: 'Tortilla chips smothered in a spicy green sauce.' },
    { name: 'Chilaquiles Rojos', desc: 'Tortilla chips smothered in a spicy tomato-based sauce.' },
    { name: 'Jamon Con Huevo', desc: 'Delicious ham and eggs served with 3 handmade tortillas for a hearty breakfast.' },
    { name: 'Chorizo Con Huevo', desc: 'Chorizo and eggs served with rice, beans, and three handmade tortillas for a hearty breakfast.' },
  ],
  'Drinks': [
    { name: 'Coca Cola' },
    { name: 'Coca Cola Bottle' },
    { name: 'Diet Coke' },
    { name: 'Sprite' },
    { name: 'Squirt' },
    { name: 'Jarrito Mandarina', desc: 'Mandarin-flavored soda.' },
    { name: 'Jarrito Tamarindo', desc: 'Tamarind-flavored drink.' },
  ],
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState<Tab>('Best Sellers');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="menu" style={{ background: 'var(--black)', padding: 'clamp(56px, 10vw, 96px) 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="section-header">
          <span className="section-eyebrow">NUESTRO MENÚ</span>
          <h2 className="section-h2">Made fresh, <em>served warm.</em></h2>
          <p className="section-sub">A taste of our most-loved dishes. The full menu is available in-store and online.</p>
        </div>

        {/* Featured photo grid — always visible */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: 28, marginBottom: 72 }} className="menu-grid">
          {FEATURED_ITEMS.map((item, i) => (
            <div
              key={item.name}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                background: 'var(--black-card)',
                borderRadius: 8,
                overflow: 'hidden',
                transition: 'all 0.3s',
                cursor: 'pointer',
                position: 'relative',
                border: `1px solid ${hoveredIdx === i ? BADGE_COLORS[i] : 'rgba(250,246,238,0.05)'}`,
                transform: hoveredIdx === i ? 'translateY(-6px)' : 'none',
                boxShadow: hoveredIdx === i ? '0 20px 50px var(--shadow-deep)' : 'none',
              }}
            >
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative' }}>
                {item.badge && (
                  <span style={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    background: BADGE_COLORS[i],
                    color: 'var(--black)',
                    padding: '5px 12px',
                    borderRadius: 999,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    zIndex: 1,
                  }}>
                    {item.badge}
                  </span>
                )}
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  style={{
                    objectFit: 'cover',
                    transition: 'transform 0.5s',
                    transform: hoveredIdx === i ? 'scale(1.06)' : 'scale(1)',
                  }}
                />
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em', color: 'var(--cream)', marginBottom: 8 }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: 14, color: 'rgba(250,246,238,0.65)', lineHeight: 1.55 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full menu by category */}
        <div style={{ borderTop: '1px solid rgba(250,246,238,0.08)', paddingTop: 64 }}>
          <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em', textAlign: 'center', marginBottom: 32, color: 'var(--cream)' }}>
            ~ Authentic Mexican Cuisine ~
          </h3>

          {/* Tabs */}
          <div style={{ display: 'flex', overflowX: 'auto', gap: 10, marginBottom: 48, paddingBottom: 4, WebkitOverflowScrolling: 'touch' as 'touch', scrollbarWidth: 'none' as 'none' }} className="menu-tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '10px 22px',
                  background: activeTab === tab ? 'var(--orange)' : 'transparent',
                  border: `1.5px solid ${activeTab === tab ? 'var(--orange)' : 'rgba(250,246,238,0.2)'}`,
                  borderRadius: 999,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 13,
                  fontWeight: 600,
                  color: activeTab === tab ? 'var(--black)' : 'rgba(250,246,238,0.7)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Menu items list */}
          <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {MENU_ITEMS[activeTab].map((item, i) => (
              <div
                key={`${activeTab}-${i}`}
                style={{
                  padding: '18px 0',
                  borderBottom: '1px solid rgba(250,246,238,0.07)',
                }}
              >
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: 18, fontWeight: 700, color: 'var(--cream)', letterSpacing: '-0.01em' }}>
                  {item.name}
                </div>
                {item.desc && (
                  <div style={{ fontSize: 14, color: 'rgba(250,246,238,0.55)', marginTop: 4, lineHeight: 1.55 }}>
                    {item.desc}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 56, fontSize: 13, color: 'rgba(250,246,238,0.5)', fontStyle: 'italic' }}>
          * Prices and availability may vary. See full menu when you order.
        </p>
      </div>

      <style>{`
        @media (min-width: 600px) { .menu-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (min-width: 1000px) { .menu-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        .menu-tabs { justify-content: center; flex-wrap: wrap; }
        @media (max-width: 500px) { .menu-tabs { justify-content: flex-start; flex-wrap: nowrap; padding: 0 4px 8px; } }
        .menu-tabs::-webkit-scrollbar { display: none; }
        .menu-tabs button { flex-shrink: 0; }
      `}</style>
    </section>
  );
}
