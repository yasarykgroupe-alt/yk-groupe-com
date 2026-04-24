/* global React, SectionHeader, Icons */
function IntroSection() {
  const values = [
    { icon: Icons.target,   title: 'Concret',   desc: 'Des livrables opérationnels, mesurables, pensés pour la performance.' },
    { icon: Icons.sparkles2,title: 'Premium',   desc: 'Un soin du détail digne des meilleures marques digitales.' },
    { icon: Icons.heart,    title: 'Humain',    desc: 'Proximité auvergnate, écoute, relation directe avec le dirigeant.' },
    { icon: Icons.bolt,     title: 'Rapide',    desc: 'Délais courts, itérations serrées, culture du ship.' },
  ];
  return (
    <div>
      <SectionHeader
        eyebrow="La marque"
        title={`Une agence digitale <span class="ink-accent">ancrée</span> en Auvergne,<br/>pensée <span class="ink-primary">pour le web.</span>`}
        lead="YK Groupe accompagne les professionnels de Gerzat, Clermont-Ferrand et de toute l'Auvergne dans leur communication digitale : sites web, SEO, SEA, réseaux sociaux et création graphique."
      />

      <div className="grid-4" style={{ marginBottom: 64 }}>
        {values.map((v, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 20, padding: 28,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'var(--primary-50)', color: 'var(--primary)',
              display: 'grid', placeItems: 'center', marginBottom: 20,
            }}>
              <v.icon size={20} />
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 6 }}>{v.title}</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>{v.desc}</div>
          </div>
        ))}
      </div>

      {/* Baseline / mission card */}
      <div style={{
        background: 'var(--ink)',
        color: 'var(--bg)',
        borderRadius: 28,
        padding: '64px 56px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 64,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -100, right: -100, width: 400, height: 400,
          background: 'var(--grad-hero)', opacity: 0.45, filter: 'blur(100px)', borderRadius: '50%',
        }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.55, marginBottom: 16 }}>
            Baseline
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.0 }}>
            Impactez,<br/>connectez.
          </div>
        </div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.55, marginBottom: 16 }}>
            Mission
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: 'inherit', opacity: 0.88, maxWidth: 480 }}>
            Rendre le digital accessible, performant et <em style={{ fontStyle: 'normal', color: 'var(--accent-2)', fontWeight: 600 }}>crédible</em> pour chaque entreprise du territoire. Un écosystème visuel qui inspire confiance, au pixel près.
          </p>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { IntroSection });
