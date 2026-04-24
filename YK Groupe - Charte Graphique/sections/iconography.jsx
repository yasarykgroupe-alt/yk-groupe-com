/* global React, SectionHeader, Icons */
function IconographySection() {
  const all = Object.entries(Icons);
  return (
    <div>
      <SectionHeader
        eyebrow="05 — Iconographie"
        title={`Icônes <span class="ink-primary">trait</span>,<br/>précises et sobres.`}
        lead="Style unique : stroke 1.75px, terminaisons arrondies, sur grille 24×24. Elles accompagnent l'information sans voler la vedette au texte. Jamais d'emoji — l'émotion passe par la composition, pas par le glyphe."
      />

      {/* Grid of icons */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32, marginBottom: 40 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 2, borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {all.map(([name, Ic]) => (
            <div key={name} style={{ background: 'var(--surface)', padding: '24px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
              <Ic size={28} />
              <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sizes + colors usage */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <div className="mini-label" style={{ marginBottom: 20 }}>Tailles standard</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 32, marginBottom: 20 }}>
            {[16, 20, 24, 32, 48].map(s => (
              <div key={s} style={{ textAlign: 'center' }}>
                <div style={{ height: 52, display: 'grid', placeItems: 'center', color: 'var(--ink)' }}>
                  <Icons.bolt size={s} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 6 }}>{s}px</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.55 }}>
            16 · inline texte · 20 · boutons · 24 · nav · 32+ · blocs features.
          </p>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <div className="mini-label" style={{ marginBottom: 20 }}>Couleur & contexte</div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {[
              { bg: 'var(--primary-50)', c: 'var(--primary)', label: 'Feature' },
              { bg: 'var(--ink)', c: 'var(--bg)', label: 'Sombre' },
              { bg: 'transparent', c: 'var(--ink)', label: 'Inline', border: true },
              { bg: 'var(--accent)', c: 'white', label: 'Emphase' },
            ].map((s,i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 14, background: s.bg, color: s.c,
                  display: 'grid', placeItems: 'center',
                  border: s.border ? '1px solid var(--border)' : 'none',
                }}>
                  <Icons.target size={28} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 8, fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { IconographySection });
