/* global React, SectionHeader, Icons */
function ApplicationsSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="11 — Applications"
        title={`Le système <span class="ink-primary">en situation.</span>`}
        lead="Vue d'ensemble : comment la charte vit sur les supports clés. Homepage, page d'offre, landing page de campagne. Tout part des mêmes tokens."
      />

      {/* Website mockup */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Homepage yk-groupe.fr</div>
      <WebsiteMock />

      <div style={{ height: 40 }}/>

      {/* Landing + offer cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div>
          <div className="mini-label" style={{ marginBottom: 14 }}>Landing page SEA</div>
          <LandingMock />
        </div>
        <div>
          <div className="mini-label" style={{ marginBottom: 14 }}>Carte offre — service</div>
          <OfferMock />
        </div>
      </div>

      <div style={{ height: 60 }}/>

      {/* Closing */}
      <div style={{
        background: 'var(--ink)', color: 'var(--bg)', borderRadius: 28,
        padding: '72px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'var(--grad-hero)', opacity: 0.25, filter: 'blur(80px)' }}/>
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.5, marginBottom: 20 }}>Fin de la charte</div>
          <div style={{ fontSize: 'clamp(44px, 5.5vw, 72px)', fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 0.95 }}>
            Une charte vivante,<br/>
            <span style={{ background: 'var(--grad-hero)', WebkitBackgroundClip: 'text', color: 'transparent' }}>pas un musée.</span>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.5, maxWidth: 580, margin: '24px auto 0', opacity: 0.8 }}>
            Ce document évolue. Une question, un cas non couvert, une décision à trancher ? Ouvrez une discussion avec l'équipe design avant d'improviser.
          </p>
          <div style={{ marginTop: 32, display: 'inline-flex', gap: 12 }}>
            <div style={{ padding: '14px 22px', background: 'var(--accent-2)', color: 'white', borderRadius: 12, fontSize: 13, fontWeight: 700 }}>contact@yk-groupe.fr</div>
            <div style={{ padding: '14px 22px', background: 'rgba(255,255,255,.1)', color: 'white', borderRadius: 12, fontSize: 13, fontWeight: 600, border: '1px solid rgba(255,255,255,.15)' }}>Slack #design-system</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserChrome({ url, children, height = 520 }) {
  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--surface)', boxShadow: 'var(--shadow)' }}>
      <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface-2)' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['#CBD0DC','#CBD0DC','#CBD0DC'].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>)}
        </div>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{url}</div>
        <div style={{ width: 40 }}/>
      </div>
      <div style={{ height, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

function WebsiteMock() {
  return (
    <BrowserChrome url="yk-groupe.fr" height={640}>
      <div style={{ height: '100%', background: 'white', display: 'flex', flexDirection: 'column' }}>
        {/* Nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 40px', borderBottom: '1px solid #EEF1F6' }}>
          <img src="assets/logo-yk-groupe-transparent.png" style={{ height: 28 }}/>
          <div style={{ display: 'flex', gap: 24, fontSize: 13, color: '#3B4168', fontWeight: 500 }}>
            <span>Offres</span><span>Méthode</span><span>Réalisations</span><span>Blog</span>
          </div>
          <div style={{ padding: '9px 16px', background: '#0A0E27', color: 'white', borderRadius: 10, fontSize: 12.5, fontWeight: 600 }}>Parlons projet →</div>
        </div>
        {/* Hero */}
        <div style={{ padding: '56px 40px 0', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40, flex: 1 }}>
          <div>
            <div style={{ display: 'inline-flex', padding: '6px 12px', borderRadius: 999, background: '#E6ECFF', color: '#0047FF', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 20 }}>
              ● Agence digitale · Auvergne
            </div>
            <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 0.95, color: '#0A0E27' }}>
              Votre <span style={{ color: '#0047FF' }}>visibilité</span><br/>
              en ligne, <span style={{ background: 'linear-gradient(135deg,#0047FF,#00D4FF)', WebkitBackgroundClip: 'text', color: 'transparent' }}>au carré.</span>
            </div>
            <div style={{ fontSize: 16, color: '#6B7390', marginTop: 20, lineHeight: 1.55, maxWidth: 440 }}>
              Sites web, SEO, SEA, réseaux sociaux. Des solutions concrètes pour les entreprises d'Auvergne qui veulent exister sur internet.
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
              <div style={{ padding: '13px 22px', background: '#0A0E27', color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600 }}>Audit offert</div>
              <div style={{ padding: '13px 22px', background: 'white', color: '#0A0E27', border: '1px solid #CBD0DC', borderRadius: 10, fontSize: 13, fontWeight: 600 }}>Voir nos réalisations</div>
            </div>
            <div style={{ display: 'flex', gap: 24, marginTop: 36 }}>
              {[{v:'80+',l:'clients actifs'},{v:'9 ans',l:'d\'expérience'},{v:'4.9/5',l:'satisfaction'}].map(s => (
                <div key={s.l}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#0A0E27', letterSpacing: '-0.02em' }}>{s.v}</div>
                  <div style={{ fontSize: 10.5, color: '#9AA1B5', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'linear-gradient(135deg,#0047FF 0%,#00D4FF 55%,#7C3AED 100%)', borderRadius: 20, height: '100%', position: 'relative', overflow: 'hidden', minHeight: 340 }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,.3), transparent 50%)' }}/>
            <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24, padding: 18, background: 'rgba(255,255,255,.12)', backdropFilter: 'blur(8px)', borderRadius: 12, border: '1px solid rgba(255,255,255,.2)' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'white', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.7 }}>Dernier projet</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'white', marginTop: 4 }}>Atelier du Pain — refonte & SEO local</div>
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function LandingMock() {
  return (
    <BrowserChrome url="yk-groupe.fr/audit-seo" height={440}>
      <div style={{ height: '100%', background: '#07080D', color: 'white', padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <img src="assets/logo-yk-groupe-white.png" style={{ height: 22, alignSelf: 'flex-start' }}/>
        <div>
          <div style={{ display: 'inline-flex', padding: '6px 12px', borderRadius: 999, background: 'rgba(0,224,255,.15)', color: '#00E0FF', fontSize: 11, fontWeight: 600, marginBottom: 14 }}>● Audit offert · 30 min</div>
          <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 0.95 }}>Votre site mérite<br/>d'être <span style={{ color: '#00E0FF' }}>trouvé.</span></div>
          <div style={{ fontSize: 13, opacity: 0.7, marginTop: 14, maxWidth: 340, lineHeight: 1.5 }}>On audite votre SEO, on vous livre 20 optimisations prioritaires. En 48h.</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, padding: '14px 18px', background: 'rgba(255,255,255,.08)', borderRadius: 10, fontSize: 12, color: 'rgba(255,255,255,.6)' }}>https://votre-site.fr</div>
          <div style={{ padding: '14px 22px', background: '#A78BFA', color: '#07080D', borderRadius: 10, fontSize: 13, fontWeight: 700 }}>Auditer →</div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function OfferMock() {
  return (
    <div style={{ borderRadius: 20, background: 'var(--surface)', border: '1px solid var(--border)', padding: 32, height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--primary-50)', color: 'var(--primary)', display: 'grid', placeItems: 'center' }}>
          <Icons.globe size={22} />
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Offre</div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.015em' }}>Site vitrine pro</div>
        </div>
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--ink)' }}>
        2 900 €<span style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 500 }}> · HT</span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 20 }}>Livré en 30 jours</div>
      <div style={{ height: 1, background: 'var(--border)', margin: '0 0 20px' }}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {['Design sur mesure','Jusqu\'à 8 pages','SEO technique inclus','1 an d\'hébergement','Formation back-office'].map(t => (
          <div key={t} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--ink-2)' }}>
            <Icons.check size={16} color="var(--success)" /> {t}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, padding: '14px 0', textAlign: 'center', background: 'var(--ink)', color: 'var(--bg)', borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
        Démarrer le projet →
      </div>
    </div>
  );
}

Object.assign(window, { ApplicationsSection });
