import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { branches } from '../data/branches';

export default function HeroBanner() {
  const navigate = useNavigate();
  const [hoveredBranch, setHoveredBranch] = useState(null);

  return (
    <section style={{ position: 'relative', width: '100%', height: '100vh', minHeight: '600px', maxHeight: '900px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>



      {/* ── 1. BACKGROUND PHOTO ── */}
      <img
        src="/images/GPS_Main_Image_hero.jpeg"
        alt="Gayatri Public School"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          objectPosition: 'right center',
          zIndex: 0,
        }}
      />

      {/* ── 2. DIRECTIONAL GRADIENT — dark LEFT, clear RIGHT ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to right, #1a2744 0%, #1a2744 38%, rgba(26,39,68,0.88) 52%, rgba(26,39,68,0.3) 70%, rgba(26,39,68,0.05) 100%)',
      }} />
      {/* Top vignette so navbar stays readable */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, rgba(26,39,68,0.5) 0%, transparent 18%)',
      }} />

      {/* ── 3. HERO CONTENT — left half only, vertically centered ── */}
      <div style={{
        position: 'relative', zIndex: 2,
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        padding: '80px 5% 0',
        maxWidth: '52%',
      }}>
        <div>
          {/* Eyebrow */}
          <p style={{
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 300,
            fontSize: '0.65rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#c9973a',
            marginBottom: '1rem',
          }}>
            Est. 2001 · CBSE Affiliated
          </p>

          {/* Heading — THE KEY: clamp keeps it 2 lines max */}
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 800,
            fontSize: 'clamp(2.2rem, 3.5vw, 3.6rem)',
            lineHeight: 1.08,
            color: 'white',
            marginBottom: '1.2rem',
            whiteSpace: 'normal',
          }}>
            Where Knowledge Meets{' '}
            <em style={{ fontStyle: 'italic', color: '#f0c97a' }}>Character.</em>
          </h1>

          {/* Gold rule */}
          <div style={{ width: '48px', height: '1px', background: '#c9973a', marginBottom: '1.2rem' }} />

          {/* Subtext */}
          <p style={{
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 300,
            fontSize: '0.95rem',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.68)',
            marginBottom: '2rem',
            maxWidth: '380px',
          }}>
            Nurturing minds with scholarship, discipline, and values that last a lifetime.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="#admissions" style={{
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 400,
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              padding: '12px 24px',
              background: '#c9973a',
              color: '#1a2744',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'background 0.25s',
            }}>
              Admissions Open
            </a>
            <a href="#branches" style={{
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 300,
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              padding: '12px 24px',
              border: '1px solid rgba(255,255,255,0.35)',
              color: 'rgba(255,255,255,0.85)',
              textDecoration: 'none',
              display: 'inline-block',
            }}>
              Our Branches
            </a>
          </div>
        </div>
      </div>


      {/* ── 4. BRANCH PILLS — pinned to bottom ── */}
      <div style={{
        position: 'relative', zIndex: 2,
        display: 'flex',
        borderTop: '1px solid rgba(255,255,255,0.12)',
        flexShrink: 0,
      }}>
        {branches.map((branch, i) => (
          <button
            key={branch.id}
            onClick={() => navigate(`/branch/${branch.slug}`)}
            onMouseEnter={() => setHoveredBranch(branch.id)}
            onMouseLeave={() => setHoveredBranch(null)}
            style={{
              flex: 1,
              padding: '14px 8px',
              textAlign: 'center',
              background: 'transparent',
              border: 'none',
              borderRight: i < branches.length - 1 ? '1px solid rgba(255,255,255,0.12)' : 'none',
              borderTop: hoveredBranch === branch.id ? '2px solid #c9973a' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
          >
            <div style={{
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 300,
              fontSize: '0.6rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: hoveredBranch === branch.id ? '#c9973a' : 'rgba(255,255,255,0.5)',
              marginBottom: '3px',
              transition: 'color 0.25s',
            }}>
              {branch.name}
            </div>
            <div style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '0.55rem',
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.1em',
            }}>
              {branch.location} ↗
            </div>
          </button>
        ))}
      </div>

    </section>
  );
}
