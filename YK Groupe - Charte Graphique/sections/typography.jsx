/* global React, SectionHeader */
function TypographySection() {
  const weights = [
    { w: 300, name: 'Light' },
    { w: 400, name: 'Regular' },
    { w: 500, name: 'Medium' },
    { w: 600, name: 'SemiBold' },
    { w: 700, name: 'Bold' },
    { w: 800, name: 'ExtraBold' },
    { w: 900, name: 'Black' },
  ];
  const scale = [
    { name: 'Display',   size: 88, weight: 900, letter: '-0.045em', line: 0.95, sample: 'Impactez, connectez.' },
    { name: 'H1',        size: 56, weight: 800, letter: '-0.03em',  line: 1.05, sample: 'Construire des marques qui convertissent.' },
    { name: 'H2',        size: 40, weight: 700, letter: '-0.025em', line: 1.1,  sample: 'SEO, SEA, réseaux sociaux.' },
    { name: 'H3',        size: 28, weight: 700, letter: '-0.015em', line: 1.2,  sample: 'Un accompagnement de proximité.' },
    { name: 'Lead',      size: 20, weight: 400, letter: '-0.005em', line: 1.5,  sample: 'L\'agence digitale de référence en Auvergne, au service de votre croissance.' },
    { name: 'Body',      size: 16, weight: 400, letter: '0',        line: 1.6,  sample: 'Nous mettons en place des solutions concrètes pour aider chaque entreprise à gagner en visibilité sur internet.' },
    { name: 'Small',     size: 13, weight: 500, letter: '0',        line: 1.5,  sample: 'Mentions légales · CGU · Politique de confidentialité' },
    { name: 'Caption',   size: 11, weight: 600, letter: '0.14em',   line: 1.4,  sample: 'EYEBROW / LABEL UI / OVERLINE', upper: true },
  ];

  return (
    <div>
      <SectionHeader
        eyebrow="04 — Typographie"
        title={`Une seule famille.<br/><span class="ink-primary">Montserrat.</span>`}
        lead="Montserrat — géométrique, lisible, généreuse — couvre tous les usages : du display le plus impactant au paragraphe courant, en passant par les interfaces. Une seule typographie pour un système simple, rigoureux, fiable."
      />

      {/* Hero type specimen */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 28,
        padding: '64px 56px', marginBottom: 48, overflow: 'hidden', position: 'relative',
      }}>
        <div style={{ position: 'absolute', top: 24, right: 32, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)' }}>Montserrat · 300 → 900</div>
        <div style={{
          fontSize: 'clamp(100px, 14vw, 220px)', fontWeight: 900, letterSpacing: '-0.06em', lineHeight: 0.85, color: 'var(--ink)'
        }}>Aa</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 24, flexWrap: 'wrap', gap: 24 }}>
          <div style={{ fontSize: 18, letterSpacing: '-0.01em' }}>
            ABCDEFGHIJKLMNOPQRSTUVWXYZ<br/>
            abcdefghijklmnopqrstuvwxyz<br/>
            0123456789 — !?&@#$%
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {weights.map(w => (
              <div key={w.w} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: w.w, letterSpacing: '-0.02em' }}>Aa</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 4, fontWeight: 600 }}>{w.w} · {w.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scale */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Échelle typographique</div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, overflow: 'hidden', marginBottom: 48 }}>
        {scale.map((s, i) => (
          <div key={s.name} style={{
            display: 'grid', gridTemplateColumns: '120px 1fr 160px', alignItems: 'center',
            padding: '24px 28px', borderTop: i ? '1px solid var(--border)' : 'none', gap: 24,
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>{s.name}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>{s.size}/{s.weight}</div>
            </div>
            <div style={{
              fontSize: s.size, fontWeight: s.weight, letterSpacing: s.letter, lineHeight: s.line,
              textTransform: s.upper ? 'uppercase' : 'none',
              color: 'var(--ink)',
            }}>{s.sample}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textAlign: 'right' }}>
              LH {s.line} · LS {s.letter}
            </div>
          </div>
        ))}
      </div>

      {/* Rules */}
      <div className="grid-2" style={{ gap: 24 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <div className="mini-label" style={{ marginBottom: 14 }}>Règles d'or</div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              'Titres : 700–900, letter-spacing négatif (-0.02 à -0.045em).',
              'Corps : 400, line-height 1.5 à 1.6, jamais en dessous de 15px sur écran.',
              'Eyebrow & labels UI : 600, uppercase, tracking +0.12 à +0.2em.',
              'Jamais plus de 3 poids différents sur une même surface visuelle.',
              'text-wrap: pretty sur les titres et paragraphes courts.',
            ].map((t, i) => (
              <li key={i} style={{ display: 'flex', gap: 12, fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>0{i+1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ background: 'var(--ink)', color: 'var(--bg)', borderRadius: 20, padding: 32 }}>
          <div className="mini-label" style={{ color: 'rgba(255,255,255,.5)', marginBottom: 14 }}>Téléchargement</div>
          <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>Montserrat</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', marginBottom: 24 }}>Famille Google Fonts, open-source, licence SIL Open Font License.</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-2)', background: 'rgba(255,255,255,.06)', padding: 14, borderRadius: 10, marginBottom: 16 }}>
            fonts.google.com/specimen/Montserrat
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,.7)', background: 'rgba(255,255,255,.06)', padding: 14, borderRadius: 10, whiteSpace: 'pre', overflowX: 'auto' }}>{`@import url('https://fonts.googleapis.com/
  css2?family=Montserrat:wght@
  300;400;500;600;700;800;900');`}</div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { TypographySection });
