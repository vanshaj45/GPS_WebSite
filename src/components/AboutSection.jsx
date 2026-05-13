// src/components/AboutSection.jsx

export default function AboutSection() {
  const values = [
    {
      label: 'Discipline',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9973a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
      ),
    },
    {
      label: 'Excellence',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9973a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ),
    },
    {
      label: 'Innovation',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9973a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/>
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
        </svg>
      ),
    },
    {
      label: 'Integrity',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9973a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .about-grid > div:last-child {
            position: static !important;
            top: auto !important;
          }
        }
      `}</style>
      <section style={{ background: '#f8f4ef', padding: '96px 0' }}>
        <div className="about-grid" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', display: 'grid', gridTemplateColumns: '1fr 420px', gap: '80px', alignItems: 'start' }}>

        {/* ── LEFT: Text content ── */}
        <div>
          {/* Eyebrow */}
          <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#c9973a', marginBottom: '0.75rem' }}>
            Our Story
          </p>

          {/* Heading */}
          <h2 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 400, fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', lineHeight: 1.15, color: '#1a2744', marginBottom: '1.5rem' }}>
            Shaping Young Minds <em style={{ fontStyle: 'italic' }}>Since 2008</em>
          </h2>

          {/* Intro paragraph */}
          <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '1rem', lineHeight: 1.75, color: '#3d3530', marginBottom: '2rem' }}>
            Since 2008, Gayatri Public School has empowered students with strong academics, values, and life skills — building responsible citizens for tomorrow.
          </p>

          {/* Thin gold rule */}
          <div style={{ width: '48px', height: '1px', background: '#c9973a', marginBottom: '2rem' }} />

          {/* Story / Vision / Mission — tighter spacing, no huge gaps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginBottom: '2.8rem' }}>
            <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.75, color: '#3d3530' }}>
              <span style={{ fontWeight: 500, color: '#1a2744' }}>Our Story — </span>
              Our founding began with a vision to create schools where every student feels seen, challenged, and inspired.
            </p>
            <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.75, color: '#3d3530' }}>
              <span style={{ fontWeight: 500, color: '#1a2744' }}>Our Vision — </span>
              To nurture future-ready citizens through inquiry, innovation, and integrity at every stage of learning.
            </p>
            <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.75, color: '#3d3530' }}>
              <span style={{ fontWeight: 500, color: '#1a2744' }}>Our Mission — </span>
              To provide a safe, inclusive, and high-performing environment where students thrive academically and personally.
            </p>
          </div>

          {/* Values grid — SVG icons, no emojis */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', border: '1px solid #e0d8d0' }}>
            {values.map((v, i) => (
              <div key={v.label} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '18px 20px',
                borderRight: i % 2 === 0 ? '1px solid #e0d8d0' : 'none',
                borderBottom: i < 2 ? '1px solid #e0d8d0' : 'none',
                background: 'white',
              }}>
                <div style={{ flexShrink: 0 }}>{v.icon}</div>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 400, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1a2744' }}>
                  {v.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Director Card ── */}
        <div style={{ position: 'sticky', top: '100px' }}>

          {/* Photo area */}
          <div style={{ width: '100%', aspectRatio: '4/3', background: '#1a2744', position: 'relative', overflow: 'hidden', marginBottom: '0' }}>
            <img 
              src="/images/GPS_director.jpeg" 
              alt="Dr. Lakhan Bairagi, Director — Gayatri Public School" 
              style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center' }} 
            />

            {/* Gold accent bar at bottom of photo */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: '#c9973a' }} />
          </div>

          {/* Card body */}
          <div style={{ background: 'white', border: '1px solid #e0d8d0', borderTop: 'none', padding: '28px 28px 24px' }}>

            {/* Name + title */}
            <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c9973a', marginBottom: '6px' }}>
              Director, Gayatri Public School
            </p>
            <h3 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '1.5rem', color: '#1a2744', lineHeight: 1.2, marginBottom: '16px' }}>
              Dr. Lakhan Bairagi
            </h3>

            {/* Thin gold rule */}
            <div style={{ width: '36px', height: '1px', background: '#c9973a', marginBottom: '16px' }} />

            {/* Quote */}
            <p style={{ fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 400, fontSize: '0.95rem', lineHeight: 1.7, color: '#3d3530', marginBottom: '20px' }}>
              "Education is not the filling of a pail, but the lighting of a fire. At Gayatri, we ignite that fire in every child."
            </p>

            {/* Meta info row */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid #e0d8d0', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.72rem', color: '#6b5f58', letterSpacing: '0.05em' }}>Established</span>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 400, fontSize: '0.72rem', color: '#1a2744' }}>2008</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.72rem', color: '#6b5f58', letterSpacing: '0.05em' }}>Affiliation</span>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 400, fontSize: '0.72rem', color: '#1a2744' }}>CBSE, New Delhi</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300, fontSize: '0.72rem', color: '#6b5f58', letterSpacing: '0.05em' }}>Campuses</span>
                <span style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 400, fontSize: '0.72rem', color: '#1a2744' }}>4 Branches</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
    </>
  );
}
