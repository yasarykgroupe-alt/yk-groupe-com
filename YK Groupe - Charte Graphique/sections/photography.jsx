/* global React, SectionHeader, Icons */
function PhotographySection() {
  const samples = [
    { label: 'Direction — Humain', gradient: 'linear-gradient(135deg,#0A1E5C 0%,#0047FF 100%)', hint: 'Portraits en situation, contrastes doux' },
    { label: 'Direction — Tech',   gradient: 'linear-gradient(135deg,#07080D 0%,#0047FF 70%,#00D4FF 100%)', hint: 'Produit / écran, éclairage dirigé' },
    { label: 'Direction — Lieu',   gradient: 'linear-gradient(135deg,#0047FF 0%,#00D4FF 100%)', hint: 'Auvergne, lumière rasante, naturel' },
    { label: 'Abstrait / Pattern', gradient: 'conic-gradient(from 45deg at 60% 40%, #0047FF, #00D4FF, #7C3AED, #0047FF)', hint: 'Textures digitales, dégradés maîtrisés' },
  ];

  return (
    <div>
      <SectionHeader
        eyebrow="06 — Photographie"
        title={`Un <span class="ink-accent">regard</span><br/>authentique et contemporain.`}
        lead="Trois univers cohabitent : portraits humains (clients, équipe), scènes de travail tech/digital, et paysages d'Auvergne pour l'ancrage. Colorimétrie contrastée, jamais surfiltrée. Les images de stock génériques sont proscrites."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 40 }}>
        {samples.map((s, i) => (
          <div key={i} style={{
            borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)',
            background: 'var(--surface)',
          }}>
            <div style={{ height: 280, background: s.gradient, position: 'relative' }}>
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,.25), transparent 60%)',
                mixBlendMode: 'overlay',
              }} />
              <div style={{ position: 'absolute', bottom: 20, left: 20, color: 'white', fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.85 }}>
                Placeholder · à remplacer par des visuels réels
              </div>
            </div>
            <div style={{ padding: '18px 22px' }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{s.label}</div>
              <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 4 }}>{s.hint}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <div className="mini-label" style={{ color: 'var(--success)', marginBottom: 14 }}>À faire</div>
          {['Lumière naturelle ou dirigée, contraste tenu','Cadrage généreux, espaces négatifs','Personnes réelles, expressions sincères','Post-prod : ombres creusées, tons neutres','Traitement duotone pour les visuels de fond'].map((t,i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: i<4?'1px solid var(--border)':'none', fontSize: 13.5, color: 'var(--ink-2)' }}>
              <Icons.check size={16} color="var(--success)" /> {t}
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <div className="mini-label" style={{ color: 'var(--accent)', marginBottom: 14 }}>À éviter</div>
          {['Stock générique "business meeting"','Filtres saturés ou vintage','Flou de profondeur excessif / bokeh kitsch','Collages d\'éléments stock hétérogènes','IA générative non maîtrisée'].map((t,i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: i<4?'1px solid var(--border)':'none', fontSize: 13.5, color: 'var(--ink-2)' }}>
              <Icons.close size={16} color="var(--accent)" /> {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { PhotographySection });
