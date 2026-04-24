/* global React, SectionHeader, Icons */
const { useState: useStateUI } = React;

function UIComponentsSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="07 — UI Kit"
        title={`Composants <span class="ink-primary">digitaux.</span>`}
        lead="La boîte à outils interface : boutons, champs, cartes, badges, tables. Cohérence garantie par un unique jeu de tokens (couleurs, radius, ombres) partagé avec le reste de la charte."
      />

      {/* Buttons */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Boutons</div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 40, marginBottom: 32 }}>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24 }}>
          <Btn kind="primary">Démarrer un projet</Btn>
          <Btn kind="secondary">En savoir plus</Btn>
          <Btn kind="ghost">Annuler</Btn>
          <Btn kind="accent">Urgent</Btn>
          <Btn kind="primary" size="sm">Petit</Btn>
          <Btn kind="primary" size="lg">Grand</Btn>
          <Btn kind="primary" icon><Icons.arrowRight size={16} /> Continuer</Btn>
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
          Radius 12 · Weight 600 · Height 40/48/56 · Transition 150ms
        </div>
      </div>

      {/* Inputs */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Champs de formulaire</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 32 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <InputDemo label="Email professionnel" placeholder="prenom@entreprise.fr" />
          <InputDemo label="Site web actuel" placeholder="https://" icon={Icons.globe} />
          <InputDemo label="Budget" value="Entre 5 000 et 15 000 €" state="filled" />
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <InputDemo label="Focus" value="Je réfléchis à un projet…" state="focus" />
          <InputDemo label="Erreur" value="email@invalide" state="error" error="Format d'email incorrect" />
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8, color: 'var(--ink-2)' }}>Préférence de contact</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Email','Téléphone','Visio'].map((o,i) => (
                <div key={o} style={{
                  padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 600,
                  background: i===0 ? 'var(--ink)' : 'var(--surface-2)',
                  color: i===0 ? 'var(--bg)' : 'var(--ink-2)',
                  border: '1px solid ' + (i===0 ? 'var(--ink)' : 'var(--border)'),
                }}>{o}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cards + Badges */}
      <div className="mini-label" style={{ marginBottom: 16 }}>Cartes · Badges · Alerts</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 }}>
        {/* Service card */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 28, position: 'relative', overflow: 'hidden' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--primary-50)', color: 'var(--primary)', display: 'grid', placeItems: 'center', marginBottom: 20 }}>
            <Icons.search size={22} />
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>SEO</div>
          <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 20 }}>Visibilité organique, contenu optimisé, positions durables.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>
            Voir l'offre <Icons.arrowRight size={14} />
          </div>
        </div>

        {/* Stat card */}
        <div style={{ background: 'var(--ink)', color: 'var(--bg)', borderRadius: 20, padding: 28 }}>
          <div className="mini-label" style={{ color: 'rgba(255,255,255,.5)', marginBottom: 20 }}>Trafic organique</div>
          <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>+284%</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, fontSize: 12.5, color: 'var(--accent-2)', fontWeight: 600 }}>
            <Icons.chart size={14} /> 12 derniers mois
          </div>
          <div style={{ marginTop: 20, height: 48, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
            {[30,45,40,55,62,58,72,78,85,90,92,100].map((h,i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, background: 'var(--accent-2)', borderRadius: 3, opacity: 0.3 + i*0.06 }}/>
            ))}
          </div>
        </div>

        {/* Alert */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <AlertCard icon={Icons.check} color="var(--success)" title="Audit SEO livré" desc="12 pages analysées · 34 optimisations proposées." />
          <AlertCard icon={Icons.bolt} color="var(--primary)" title="Nouvelle campagne" desc="Google Ads lancée sur 3 groupes d'annonces." />
          <AlertCard icon={Icons.sparkle} color="var(--accent)" title="Mise en ligne" desc="Le nouveau site est live ce matin 🎯" />
        </div>
      </div>

      {/* Badges */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {[
          { l: 'Nouveau',   bg: 'var(--primary-50)', c: 'var(--primary)' },
          { l: 'En cours',  bg: 'color-mix(in oklab, var(--warning) 15%, transparent)', c: 'var(--warning)' },
          { l: 'Livré',     bg: 'color-mix(in oklab, var(--success) 15%, transparent)', c: 'var(--success)' },
          { l: 'Prioritaire', bg: 'color-mix(in oklab, var(--accent) 15%, transparent)', c: 'var(--accent)' },
          { l: 'Archivé',   bg: 'var(--surface-2)', c: 'var(--muted)' },
        ].map(b => (
          <span key={b.l} style={{ padding: '6px 12px', borderRadius: 999, background: b.bg, color: b.c, fontSize: 12, fontWeight: 600 }}>{b.l}</span>
        ))}
      </div>
    </div>
  );
}

function Btn({ kind = 'primary', size = 'md', icon, children }) {
  const sizes = { sm: { p: '8px 14px', fs: 12.5, r: 10 }, md: { p: '12px 20px', fs: 13.5, r: 12 }, lg: { p: '16px 28px', fs: 15, r: 14 } };
  const styles = {
    primary:   { bg: 'var(--ink)',    c: 'var(--bg)', b: '1px solid var(--ink)' },
    secondary: { bg: 'var(--surface)',c: 'var(--ink)',b: '1px solid var(--border-strong)' },
    ghost:     { bg: 'transparent',   c: 'var(--ink-2)', b: '1px solid transparent' },
    accent:    { bg: 'var(--accent)', c: '#fff', b: '1px solid var(--accent)' },
  }[kind];
  const s = sizes[size];
  return (
    <button style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: s.p, borderRadius: s.r, fontSize: s.fs, fontWeight: 600,
      background: styles.bg, color: styles.c, border: styles.b,
      cursor: 'pointer', transition: 'transform .15s',
    }}>{children}</button>
  );
}

function InputDemo({ label, placeholder, value, state, icon: Ic, error }) {
  const borderColor = state === 'error' ? 'var(--accent)' : state === 'focus' ? 'var(--primary)' : 'var(--border-strong)';
  const ring = state === 'focus' ? '0 0 0 4px color-mix(in oklab, var(--primary) 25%, transparent)' : state === 'error' ? '0 0 0 4px color-mix(in oklab, var(--accent) 20%, transparent)' : 'none';
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', marginBottom: 8 }}>{label}</div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--bg)', border: `1.5px solid ${borderColor}`,
        borderRadius: 10, padding: '12px 14px', boxShadow: ring, transition: 'all .15s',
      }}>
        {Ic && <Ic size={16} color="var(--muted)" />}
        <input
          defaultValue={value || ''}
          placeholder={placeholder}
          style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 14, color: 'var(--ink)', fontFamily: 'inherit' }}
        />
      </div>
      {error && <div style={{ fontSize: 12, color: 'var(--accent)', marginTop: 6, fontWeight: 500 }}>{error}</div>}
    </div>
  );
}

function AlertCard({ icon: Ic, color, title, desc }) {
  return (
    <div style={{
      display: 'flex', gap: 12, padding: 16, borderRadius: 14,
      background: 'var(--surface)', border: '1px solid var(--border)',
    }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: `color-mix(in oklab, ${color} 15%, transparent)`, color, display: 'grid', placeItems: 'center', flex: 'none' }}>
        <Ic size={16} />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{desc}</div>
      </div>
    </div>
  );
}

Object.assign(window, { UIComponentsSection });
