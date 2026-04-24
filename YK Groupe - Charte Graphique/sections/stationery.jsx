/* global React, SectionHeader, Icons */
function StationerySection() {
  return (
    <div>
      <SectionHeader
        eyebrow="10 — Papeterie"
        title={`Supports <span class="ink-accent">print</span> &<br/>signature pro.`}
        lead="Carte de visite, papier à en-tête, signature email. Trois touches de contact, même signature visuelle."
      />

      {/* Business cards */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Cartes de visite — 85 × 55 mm</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginBottom: 48 }}>
        {/* Recto */}
        <div style={{ perspective: 1200 }}>
          <div style={{
            aspectRatio: '85/55', background: 'var(--ink)', color: 'var(--bg)',
            borderRadius: 8, padding: 28, position: 'relative', overflow: 'hidden',
            boxShadow: '0 30px 60px -20px rgba(0,0,0,.35)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            <div style={{ position: 'absolute', top: -60, right: -60, width: 240, height: 240, borderRadius: '50%', background: 'var(--grad-hero)', opacity: 0.35, filter: 'blur(30px)' }}/>
            <img src="assets/logo-yk-groupe-white.png" style={{ height: 40, width: 'auto', alignSelf: 'flex-start', position: 'relative' }}/>
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>Yanis Karimov</div>
              <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4 }}>Directeur — YK Groupe</div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, textAlign: 'center' }}>Recto</div>
        </div>
        {/* Verso */}
        <div style={{ perspective: 1200 }}>
          <div style={{
            aspectRatio: '85/55', background: 'var(--surface)', color: 'var(--ink)',
            border: '1px solid var(--border)',
            borderRadius: 8, padding: 28, display: 'grid', gridTemplateColumns: '1fr auto',
            boxShadow: '0 30px 60px -20px rgba(0,0,0,.12)',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>Agence digitale · Auvergne</div>
              <div style={{ fontSize: 12, lineHeight: 1.7 }}>
                <div>contact@yk-groupe.fr</div>
                <div>+33 4 73 XX XX XX</div>
                <div>yk-groupe.fr</div>
                <div style={{ color: 'var(--muted)' }}>Gerzat · 63360</div>
              </div>
            </div>
            <div style={{ alignSelf: 'end', width: 4, background: 'var(--accent)', borderRadius: 2 }}/>
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, textAlign: 'center' }}>Verso</div>
        </div>
      </div>

      {/* Letterhead + signature */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 28 }}>
        {/* Letterhead */}
        <div>
          <div className="mini-label" style={{ marginBottom: 14 }}>Papier à en-tête — A4</div>
          <div style={{
            aspectRatio: '210/297', background: 'white', color: '#0A0E27',
            borderRadius: 6, boxShadow: '0 20px 50px -10px rgba(0,0,0,.15)',
            padding: '48px 52px', display: 'flex', flexDirection: 'column',
            border: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: 20, borderBottom: '2px solid #0047FF' }}>
              <img src="assets/logo-yk-groupe-transparent.png" style={{ height: 36, width: 'auto' }}/>
              <div style={{ fontSize: 9, color: '#6B7390', textAlign: 'right', lineHeight: 1.5 }}>
                YK Groupe · SARL au capital de 10 000€<br/>
                SIRET 000 000 000 00000 · RCS Clermont-Ferrand
              </div>
            </div>
            <div style={{ paddingTop: 40, flex: 1, fontSize: 11, lineHeight: 1.8, color: '#3B4168' }}>
              <div style={{ textAlign: 'right', marginBottom: 40 }}>
                <div>Gerzat, le 24 avril 2026</div>
              </div>
              <div>Madame, Monsieur,</div>
              <div style={{ marginTop: 16, color: '#9AA1B5' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum…</div>
            </div>
            <div style={{ borderTop: '1px solid #E5E7EE', paddingTop: 12, fontSize: 9, color: '#9AA1B5', display: 'flex', justifyContent: 'space-between' }}>
              <span>yk-groupe.fr</span>
              <span>contact@yk-groupe.fr</span>
              <span>04 73 XX XX XX</span>
            </div>
          </div>
        </div>

        {/* Email signature */}
        <div>
          <div className="mini-label" style={{ marginBottom: 14 }}>Signature email</div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 28 }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>De : yanis@yk-groupe.fr</div>
            <div style={{ padding: 20, background: 'white', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 16, fontFamily: 'Montserrat, sans-serif' }}>
                <div style={{ width: 3, borderRadius: 2, background: '#0047FF', flex: 'none' }}/>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#0A0E27' }}>Yanis Karimov</div>
                  <div style={{ fontSize: 11, color: '#6B7390', marginTop: 2 }}>Directeur · <span style={{ color: '#0047FF', fontWeight: 600 }}>YK Groupe</span></div>
                  <div style={{ marginTop: 10, fontSize: 11, color: '#6B7390', lineHeight: 1.6 }}>
                    +33 4 73 XX XX XX · <span style={{ color: '#0047FF' }}>yk-groupe.fr</span><br/>
                    Agence digitale — Gerzat, Auvergne
                  </div>
                  <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                    {['Li','Fb','Ig'].map(s => (
                      <div key={s} style={{ width: 22, height: 22, borderRadius: 5, background: '#0A0E27', color: 'white', fontSize: 9, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{s}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16, padding: 12, background: 'var(--surface-2)', borderRadius: 8, fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>
              Code HTML fourni · compatible Gmail, Outlook, Apple Mail, Superhuman.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StationerySection });
