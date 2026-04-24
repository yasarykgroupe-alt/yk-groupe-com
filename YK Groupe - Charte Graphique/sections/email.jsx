/* global React, SectionHeader, Icons */
function EmailSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="09 — Emailing"
        title={`Newsletter &<br/><span class="ink-primary">transactionnel.</span>`}
        lead="Deux templates maîtres : la newsletter éditoriale (mensuelle) et les emails transactionnels (confirmation, relance, livrable). Largeur 600px, typo système en fallback, images optionnelles."
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {/* Newsletter */}
        <div>
          <div className="mini-label" style={{ marginBottom: 14 }}>Newsletter mensuelle</div>
          <div style={{ background: 'var(--surface-2)', borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
            <EmailShell>
              {/* Header */}
              <div style={{ padding: '28px 32px 20px', borderBottom: '3px solid var(--accent)' }}>
                <img src="assets/logo-yk-groupe-transparent.png" style={{ height: 34, width: 'auto' }}/>
              </div>
              {/* Hero */}
              <div style={{ padding: '36px 32px 28px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#0047FF', marginBottom: 12 }}>Édition #012 · Avril</div>
                <h3 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.05, color: '#0A0E27' }}>
                  Le digital en Auvergne, ce mois-ci.
                </h3>
                <p style={{ fontSize: 14, color: '#6B7390', marginTop: 12, lineHeight: 1.55 }}>
                  Les actus, chiffres et cas d'école qui comptent pour les entreprises de la région. 5 minutes, pas plus.
                </p>
              </div>
              {/* Article */}
              <div style={{ padding: '0 32px 24px' }}>
                <div style={{ height: 140, borderRadius: 10, background: 'linear-gradient(135deg,#0047FF,#00D4FF)', marginBottom: 16 }}/>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#0047FF', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Étude de cas</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#0A0E27', marginTop: 6, lineHeight: 1.25 }}>Comment l'Atelier du Pain a triplé ses commandes en ligne</div>
                <div style={{ fontSize: 13, color: '#6B7390', marginTop: 8 }}>Site vitrine + click & collect + Google Ads ciblé local.</div>
                <div style={{ marginTop: 14, display: 'inline-flex', padding: '10px 16px', background: '#0A0E27', color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 600 }}>
                  Lire l'article →
                </div>
              </div>
              {/* Footer */}
              <div style={{ padding: '20px 32px', background: '#F6F7FB', fontSize: 11, color: '#6B7390', textAlign: 'center' }}>
                YK Groupe · Gerzat · <span style={{ color: '#0047FF' }}>Se désabonner</span>
              </div>
            </EmailShell>
          </div>
        </div>

        {/* Transactional */}
        <div>
          <div className="mini-label" style={{ marginBottom: 14 }}>Transactionnel — livraison</div>
          <div style={{ background: 'var(--surface-2)', borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
            <EmailShell>
              <div style={{ padding: '24px 32px' }}>
                <img src="assets/logo-yk-groupe-transparent.png" style={{ height: 28, width: 'auto' }}/>
              </div>
              <div style={{ padding: '0 32px 24px' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'color-mix(in srgb, #00B894 15%, white)', display: 'grid', placeItems: 'center', marginBottom: 20 }}>
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#00B894" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-11"/></svg>
                </div>
                <h3 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: '#0A0E27', lineHeight: 1.1 }}>Votre audit SEO est prêt.</h3>
                <p style={{ fontSize: 14, color: '#6B7390', marginTop: 10, lineHeight: 1.55 }}>
                  Bonjour Claire,<br/>
                  Comme promis, voici l'audit complet de votre site. 34 optimisations identifiées, priorisées, avec estimation d'impact.
                </p>
                <div style={{ marginTop: 20, padding: 18, background: '#F6F7FB', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #E5E7EE' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0A0E27' }}>audit-seo-atelier.pdf</div>
                    <div style={{ fontSize: 11, color: '#9AA1B5', marginTop: 2 }}>4.2 Mo · 24 pages</div>
                  </div>
                  <div style={{ padding: '8px 14px', background: '#0047FF', color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 600 }}>Télécharger</div>
                </div>
                <div style={{ marginTop: 28, display: 'inline-flex', padding: '14px 22px', background: '#0A0E27', color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600 }}>
                  Réserver la restitution (30 min) →
                </div>
              </div>
              <div style={{ padding: '16px 32px', background: '#F6F7FB', fontSize: 11, color: '#6B7390' }}>
                YK Groupe — contact@yk-groupe.fr — 04 73 XX XX XX
              </div>
            </EmailShell>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailShell({ children }) {
  return (
    <div style={{ background: 'white', borderRadius: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.06)', overflow: 'hidden', maxWidth: 600, margin: '0 auto', fontFamily: 'Montserrat, sans-serif' }}>
      {children}
    </div>
  );
}

Object.assign(window, { EmailSection });
