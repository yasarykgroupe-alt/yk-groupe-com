/* global React, useTheme, Icons */
function CoverSection() {
  const { theme } = useTheme();
  return (
    <div style={{ position: 'relative', minHeight: '70vh', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'center' }}>
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 999, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12, fontWeight: 600, color: 'var(--ink-2)', marginBottom: 32 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--accent)' }} />
          Édition 2026 — v1.0
        </div>

        <h1 style={{
          fontSize: 'clamp(56px, 7vw, 108px)',
          fontWeight: 900,
          letterSpacing: '-0.045em',
          lineHeight: 0.92,
          color: 'var(--ink)',
          marginBottom: 28,
        }}>
          Charte<br/>
          <span style={{
            background: 'var(--grad-hero)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}>graphique</span>
        </h1>

        <p style={{ fontSize: 22, lineHeight: 1.45, color: 'var(--ink-2)', maxWidth: 560, fontWeight: 400, marginBottom: 40 }}>
          Le système visuel de YK Groupe — agence digitale en Auvergne. Logo, couleurs, typographies et composants pour une communication cohérente, premium et pensée pour le web.
        </p>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 56 }}>
          <a href="#logo" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '14px 22px', borderRadius: 12,
            background: 'var(--ink)', color: 'var(--bg)',
            fontSize: 14, fontWeight: 600, border: 'none',
          }}>
            Explorer la charte <Icons.arrowRight size={16} />
          </a>
          <a href="#colors" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '14px 22px', borderRadius: 12,
            background: 'var(--surface)', color: 'var(--ink)',
            fontSize: 14, fontWeight: 600, border: '1px solid var(--border-strong)',
          }}>
            Palette couleurs
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, maxWidth: 520 }}>
          {[
            { k: '11', v: 'sections' },
            { k: '2', v: 'directions créatives' },
            { k: '32', v: 'composants UI' },
          ].map(s => (
            <div key={s.v}>
              <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--ink)' }}>{s.k}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — stacked cards preview */}
      <div style={{ position: 'relative', height: 540 }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'var(--grad-hero)',
          opacity: theme === 'nuit' ? 0.35 : 0.18,
          filter: 'blur(80px)',
          borderRadius: '50%',
        }} />
        {/* Card 1 — logo */}
        <div style={{
          position: 'absolute', top: 40, right: 0, width: 340, height: 220,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-lg)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          transform: 'rotate(2deg)',
        }}>
          <div className="mini-label">Logo principal</div>
          <img src="assets/logo-yk-groupe-transparent.png" alt="YK Groupe" style={{ width: '100%', objectFit: 'contain' }} />
          <div style={{ display: 'flex', gap: 8, fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
            <span>YK-LOGO-01</span><span>·</span><span>PNG · SVG · PDF</span>
          </div>
        </div>
        {/* Card 2 — swatches */}
        <div style={{
          position: 'absolute', bottom: 40, left: 0, width: 320, height: 220,
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-lg)',
          display: 'flex', flexDirection: 'column', gap: 16,
          transform: 'rotate(-2deg)',
        }}>
          <div className="mini-label">Palette · {theme === 'nuit' ? 'Nuit' : 'Électrique'}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 1 }}>
            <div style={{ background: 'var(--primary)', borderRadius: 10 }}/>
            <div style={{ background: 'var(--accent)', borderRadius: 10 }}/>
            <div style={{ background: 'var(--ink)', borderRadius: 10 }}/>
            <div style={{ background: 'var(--success)', borderRadius: 10 }}/>
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
            #{theme === 'nuit' ? '00E0FF' : '2D5BFF'} · principal
          </div>
        </div>
        {/* Card 3 — type */}
        <div style={{
          position: 'absolute', top: 180, right: 70, width: 220, height: 150,
          background: 'var(--ink)', color: 'var(--surface)',
          borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-lg)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          transform: 'rotate(5deg)',
        }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.6 }}>Typography</div>
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.9 }}>Aa</div>
          <div style={{ fontSize: 11, opacity: 0.7, fontFamily: 'var(--font-mono)' }}>Montserrat</div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { CoverSection });
