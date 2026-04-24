/* global React, SectionHeader, Icons */
function SocialSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="08 — Réseaux sociaux"
        title={`Templates <span class="ink-primary">social.</span>`}
        lead="Un système de composition simple — grand titre, mot clé en couleur, signature discrète — qui reste reconnaissable au scroll. LinkedIn, Instagram, Facebook : mêmes tokens, trois ratios."
      />

      {/* LinkedIn post */}
      <div className="mini-label" style={{ marginBottom: 16 }}>LinkedIn — post 1200×1200</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
        <SocialCard variant="quote" />
        <SocialCard variant="stat" />
        <SocialCard variant="hook" />
      </div>

      {/* Instagram story */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Instagram — story 1080×1920</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
        <StoryCard variant="tip" />
        <StoryCard variant="cover" />
        <StoryCard variant="carousel" />
        <StoryCard variant="announce" />
      </div>

      {/* Cover photo */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Bannière LinkedIn / Facebook</div>
      <div style={{
        aspectRatio: '1584 / 396',
        background: 'var(--grad-hero)',
        borderRadius: 20, padding: 56, position: 'relative', overflow: 'hidden',
        color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 12 }}>Agence digitale · Auvergne</div>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1 }}>
            Votre visibilité,<br/>notre métier.
          </div>
        </div>
        <img src="assets/logo-yk-groupe-white.png" style={{ height: 80, width: 'auto', opacity: 0.95 }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,.2), transparent 50%)', pointerEvents: 'none' }}/>
      </div>
    </div>
  );
}

function SocialCard({ variant }) {
  if (variant === 'quote') {
    return (
      <div style={{ aspectRatio: '1/1', background: 'var(--ink)', color: 'var(--bg)', borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, fontSize: 200, lineHeight: 1, fontWeight: 900, color: 'var(--accent-2)', opacity: 0.3 }}>"</div>
        <Icons.quote size={32} color="var(--accent-2)" />
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.25 }}>
            "YK Groupe a doublé notre trafic organique en 6 mois."
          </div>
          <div style={{ fontSize: 11, color: 'var(--accent-2)', marginTop: 14, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Marie L. — Artisan Auvergnat</div>
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.5 }}>YK Groupe</div>
      </div>
    );
  }
  if (variant === 'stat') {
    return (
      <div style={{ aspectRatio: '1/1', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Étude secteur · Local</div>
          <div style={{ fontSize: 84, fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, marginTop: 20, color: 'var(--primary)' }}>72%</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)', marginTop: 12, lineHeight: 1.3, textWrap: 'pretty' }}>
            des recherches locales se terminent par une visite en magasin dans la journée.
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>source · Google, 2024</div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.12em' }}>@YKGROUPE</div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ aspectRatio: '1/1', background: 'var(--accent)', color: 'white', borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', bottom: -60, left: -40, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,.12)' }}/>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.85, position: 'relative' }}>Le conseil YK</div>
      <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.05, position: 'relative' }}>
        Un site qui charge en 2s convertit <em style={{ fontStyle: 'normal', background: 'white', color: 'var(--accent)', padding: '0 8px', borderRadius: 6 }}>3×</em> plus qu'un site à 5s.
      </div>
      <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', position: 'relative' }}>SWIPE →</div>
    </div>
  );
}

function StoryCard({ variant }) {
  const base = { aspectRatio: '9/16', borderRadius: 14, padding: 20, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };
  if (variant === 'cover') return (
    <div style={{ ...base, background: 'var(--grad-hero)', color: 'white' }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.85 }}>Nouveau</div>
      <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1 }}>Lancez votre site en 30 jours.</div>
      <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.8 }}>yk-groupe.fr</div>
    </div>
  );
  if (variant === 'tip') return (
    <div style={{ ...base, background: 'var(--ink)', color: 'var(--bg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--accent-2)', color: 'white', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 12 }}>1</div>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7 }}>Astuce SEO</div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
        Pensez <span style={{ color: 'var(--accent-2)' }}>intention</span>, pas mot-clé.
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, opacity: 0.6 }}>
        <span>@ykgroupe</span><span>1/5</span>
      </div>
    </div>
  );
  if (variant === 'carousel') return (
    <div style={{ ...base, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--ink)' }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--primary)' }}>5 étapes</div>
      <div>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1 }}>Auditer votre site en 10 min.</div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 10 }}>Sans outil, sans compte.</div>
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {[1,1,0,0,0].map((a,i) => <div key={i} style={{ flex: 1, height: 3, background: a ? 'var(--ink)' : 'var(--border)', borderRadius: 2 }}/>)}
      </div>
    </div>
  );
  return (
    <div style={{ ...base, background: 'var(--accent)', color: 'white' }}>
      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase' }}>NEW · Avril 2026</div>
      <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1 }}>On recrute un·e chef·fe de projet digital.</div>
      <div style={{
        alignSelf: 'flex-start', padding: '8px 14px', background: 'white', color: 'var(--accent)', borderRadius: 999, fontSize: 11, fontWeight: 700,
      }}>Postuler →</div>
    </div>
  );
}

Object.assign(window, { SocialSection });
