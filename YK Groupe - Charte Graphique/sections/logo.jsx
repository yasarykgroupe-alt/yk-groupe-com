/* global React, SectionHeader, Icons, useTheme */
function LogoSection() {
  const { theme } = useTheme();
  const isDark = theme === 'nuit';
  return (
    <div>
      <SectionHeader
        eyebrow="02 — Logo"
        title={`Le logo,<br/>notre <span class="ink-accent">signature.</span>`}
        lead="Le logo YK Groupe est préservé tel quel. Il associe un lettrage massif en noir et une courbe dynamique — symbole du mouvement, de la trajectoire qu'on imprime à vos projets."
      />

      {/* Primary display */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 28,
        padding: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 320,
        marginBottom: 24,
        position: 'relative',
      }}>
        <img src="assets/logo-yk-groupe-transparent.png" alt="Logo YK Groupe" style={{ maxWidth: 520, width: '70%' }} />
        <div style={{
          position: 'absolute', top: 20, left: 20,
          fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)',
        }}>Version principale · fond clair</div>
      </div>

      {/* Variations */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 72 }}>
        <LogoVariant label="Sur fond sombre" bg="#0A0E27" src="assets/logo-yk-groupe-white.png" />
        <LogoVariant label="Sur fond couleur" bg="#2D5BFF" src="assets/logo-yk-groupe-white.png" />
        <LogoVariant label="Monochrome noir" bg="#F6F7FB" src="assets/logo-yk-groupe-mono.png" />
      </div>

      {/* Construction / safe area */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 40, marginBottom: 72 }}>
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 20, padding: 40,
          backgroundImage: 'linear-gradient(rgba(45,91,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(45,91,255,.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div className="mini-label" style={{ marginBottom: 16 }}>Zone de protection</div>
          <div style={{ position: 'relative', padding: 40, border: '1.5px dashed var(--primary)', borderRadius: 12 }}>
            <img src="assets/logo-yk-groupe-transparent.png" alt="" style={{ width: '100%' }} />
            {/* corner markers */}
            {['tl','tr','bl','br'].map(p => (
              <div key={p} style={{
                position: 'absolute',
                [p[0]==='t'?'top':'bottom']: -6,
                [p[1]==='l'?'left':'right']: -6,
                width: 12, height: 12, borderRadius: 3, background: 'var(--accent)',
              }}/>
            ))}
            <div style={{
              position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
              background: 'var(--surface)', padding: '2px 8px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--primary)',
            }}>= X (hauteur du Y)</div>
          </div>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 20, lineHeight: 1.5 }}>
            Conservez une marge minimale équivalente à la hauteur de la lettre « Y » de chaque côté du logo. Aucun texte ou élément graphique ne doit entrer dans cette zone.
          </p>
        </div>

        <div style={{
          background: 'var(--ink)', color: 'var(--bg)',
          borderRadius: 20, padding: 40,
        }}>
          <div className="mini-label" style={{ color: 'rgba(255,255,255,.5)', marginBottom: 20 }}>Tailles minimales</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {[
              { label: 'Écran · web', value: '120 px', note: 'largeur minimale' },
              { label: 'Écran · favicon', value: '32 px', note: 'version monogramme YK' },
              { label: 'Print', value: '25 mm', note: 'largeur minimale' },
            ].map((t,i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,.1)' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{t.label}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', marginTop: 2 }}>{t.note}</div>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--accent-2)', fontWeight: 600 }}>{t.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Do / Don't */}
      <div className="mini-label" style={{ marginBottom: 20 }}>À faire / à éviter</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <DoDont ok label="Préserver les proportions">
          <img src="assets/logo-yk-groupe-transparent.png" alt="" style={{ width: '100%' }} />
        </DoDont>
        <DoDont label="Ne pas étirer">
          <img src="assets/logo-yk-groupe-transparent.png" alt="" style={{ width: '100%', transform: 'scaleX(1.3) scaleY(0.7)' }} />
        </DoDont>
        <DoDont label="Ne pas recolorer">
          <img src="assets/logo-yk-groupe-transparent.png" alt="" style={{ width: '100%', filter: 'hue-rotate(140deg) saturate(1.5)' }} />
        </DoDont>
        <DoDont label="Ne pas ajouter d'ombre">
          <img src="assets/logo-yk-groupe-transparent.png" alt="" style={{ width: '100%', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,.4))' }} />
        </DoDont>
      </div>
    </div>
  );
}

function LogoVariant({ label, bg, src }) {
  return (
    <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)' }}>
      <div style={{ background: bg, height: 180, display: 'grid', placeItems: 'center', padding: 32 }}>
        <img src={src} alt="" style={{ maxWidth: '80%', maxHeight: '70%', objectFit: 'contain' }} />
      </div>
      <div style={{ padding: '14px 18px', background: 'var(--surface)', fontSize: 12.5, color: 'var(--ink-2)', fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}

function DoDont({ ok, label, children }) {
  return (
    <div style={{
      borderRadius: 16, border: '1px solid var(--border)', overflow: 'hidden',
      background: 'var(--surface)',
    }}>
      <div style={{ height: 140, background: 'var(--surface-2)', display: 'grid', placeItems: 'center', padding: 20, position: 'relative' }}>
        <div style={{ width: '100%' }}>{children}</div>
        <div style={{
          position: 'absolute', top: 10, right: 10,
          width: 22, height: 22, borderRadius: 999,
          background: ok ? 'var(--success)' : 'var(--accent)',
          color: 'white', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 900,
        }}>{ok ? '✓' : '✕'}</div>
      </div>
      <div style={{ padding: '12px 16px', fontSize: 12.5, color: 'var(--ink-2)', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { LogoSection });
