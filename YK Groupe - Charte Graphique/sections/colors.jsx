/* global React, SectionHeader, Swatch, useTheme */
function ColorsSection() {
  const { theme } = useTheme();

  const palettes = {
    electrique: {
      title: 'Électrique',
      desc: 'Une palette claire, premium, pensée pour les interfaces SaaS et le marketing B2B. Bleu laba électrique dominant, cyan tech en accent, teintes neutres pour respirer.',
      primary: [
        { name: 'Ink / Navy',  hex: '#0A0E27', usage: 'Texte principal, titres' },
        { name: 'Primaire — Bleu laba', hex: '#0047FF', usage: 'CTA, liens, marque digitale' },
        { name: 'Accent — Cyan', hex: '#00D4FF', usage: 'Emphase, énergie tech' },
        { name: 'Off-white',   hex: '#F6F7FB', usage: 'Fond, surfaces calmes' },
      ],
      secondary: [
        { name: 'Violet',  hex: '#7C3AED' },
        { name: 'Magenta', hex: '#D946EF' },
        { name: 'Success', hex: '#00B894' },
        { name: 'Warning', hex: '#F59E0B' },
      ],
      grays: ['#FFFFFF', '#F6F7FB', '#E5E7EE', '#CBD0DC', '#9AA1B5', '#6B7390', '#3B4168', '#0A0E27'],
    },
    nuit: {
      title: 'Nuit',
      desc: 'Une palette dark-first, plus audacieuse, dans l\'esprit des agences US premium (Vercel, Framer). Cyan électrique sur fond quasi-noir, violet pâle et ambre pour l\'énergie.',
      primary: [
        { name: 'Noir profond',  hex: '#07080D', usage: 'Fond principal' },
        { name: 'Primaire',      hex: '#00E0FF', usage: 'CTA, liens, énergie' },
        { name: 'Accent — Violet', hex: '#A78BFA', usage: 'Emphase, créativité' },
        { name: 'Blanc lumineux',hex: '#F4F5FA', usage: 'Texte principal' },
      ],
      secondary: [
        { name: 'Ambre',   hex: '#FBBF24' },
        { name: 'Magenta', hex: '#F472B6' },
        { name: 'Success', hex: '#2BE090' },
        { name: 'Warning', hex: '#FFD24A' },
      ],
      grays: ['#07080D', '#101119', '#181A26', '#22253A', '#343855', '#5A5F7A', '#8A8FAA', '#F4F5FA'],
    },
  };

  const p = palettes[theme];

  return (
    <div>
      <SectionHeader
        eyebrow="03 — Couleurs"
        title={`La palette,<br/>notre <span class="ink-primary">langage chromatique.</span>`}
        lead={p.desc}
        kicker={
          <div style={{ display: 'inline-flex', gap: 8, padding: '6px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
            <PaletteToggle active={theme === 'electrique'} label="Électrique" />
            <PaletteToggle active={theme === 'nuit'} label="Nuit" />
            <span style={{ alignSelf: 'center', padding: '0 10px', fontSize: 11, color: 'var(--muted)' }}>Bascule dans <b style={{ color: 'var(--ink)' }}>Tweaks</b> ↓</span>
          </div>
        }
      />

      {/* Primary */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Couleurs principales · {p.title}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 56 }}>
        {p.primary.map(c => <Swatch key={c.hex} color={c.hex} name={c.name} hex={c.hex} usage={c.usage} big />)}
      </div>

      {/* Secondary */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Couleurs secondaires · UI & data viz</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 56 }}>
        {p.secondary.map(c => <Swatch key={c.hex} color={c.hex} name={c.name} hex={c.hex} />)}
      </div>

      {/* Neutrals scale */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Échelle de gris · 00 → 900</div>
      <div style={{
        display: 'grid', gridTemplateColumns: `repeat(${p.grays.length}, 1fr)`,
        borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 56,
      }}>
        {p.grays.map((g, i) => {
          const lum = getLuminanceLocal(g);
          const txt = lum > 0.55 ? '#0A0E27' : '#FFFFFF';
          return (
            <div key={g} style={{ background: g, color: txt, padding: '28px 14px 18px', minHeight: 120, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.6, letterSpacing: '0.12em' }}>N{String(i*100).padStart(3,'0')}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, marginTop: 4 }}>{g}</div>
            </div>
          );
        })}
      </div>

      {/* Gradient */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Dégradé signature</div>
      <div style={{
        height: 180, borderRadius: 20,
        background: 'var(--grad-hero)',
        display: 'flex', alignItems: 'flex-end', padding: 28, color: 'white',
        marginBottom: 40,
      }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.8 }}>Gradient YK</div>
          <div className="mono" style={{ fontSize: 12, opacity: 0.9, marginTop: 6 }}>
            linear-gradient(135deg, primary 0%, violet 50%, accent 100%)
          </div>
        </div>
      </div>

      {/* Usage rules */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
        <div className="mini-label" style={{ marginBottom: 16 }}>Règles d'usage · ratio 60-30-10</div>
        <div style={{ display: 'grid', gridTemplateColumns: '60fr 30fr 10fr', gap: 8, height: 60, marginBottom: 16 }}>
          <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 600 }}>60% Neutre</div>
          <div style={{ background: 'var(--primary)', borderRadius: 8, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 600, color: 'white' }}>30% Primaire</div>
          <div style={{ background: 'var(--accent)', borderRadius: 8, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 600, color: 'white' }}>10%</div>
        </div>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6 }}>
          <b style={{ color: 'var(--ink)' }}>Neutre</b> pour les surfaces et le texte (lisibilité, respiration). <b style={{ color: 'var(--ink)' }}>Primaire</b> pour les éléments d'action et la signature marque. <b style={{ color: 'var(--ink)' }}>Accent rouge</b> réservé aux points d'emphase et au rappel du logo.
        </p>
      </div>
    </div>
  );
}

function PaletteToggle({ active, label }) {
  return (
    <div style={{
      padding: '8px 14px', borderRadius: 8,
      background: active ? 'var(--ink)' : 'transparent',
      color: active ? 'var(--bg)' : 'var(--ink-2)',
      fontSize: 12, fontWeight: 600,
    }}>{label}</div>
  );
}

function getLuminanceLocal(hex) {
  const h = hex.replace('#','');
  const r = parseInt(h.substring(0,2), 16) / 255;
  const g = parseInt(h.substring(2,4), 16) / 255;
  const b = parseInt(h.substring(4,6), 16) / 255;
  const a = [r,g,b].map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4));
  return 0.2126*a[0] + 0.7152*a[1] + 0.0722*a[2];
}

Object.assign(window, { ColorsSection });
