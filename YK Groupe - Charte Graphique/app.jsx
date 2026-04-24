/* global React, ReactDOM, ThemeCtx,
   CoverSection, IntroSection, LogoSection, ColorsSection, TypographySection,
   IconographySection, PhotographySection, UIComponentsSection, SocialSection,
   EmailSection, StationerySection, ApplicationsSection,
   TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakSelect, TweakToggle */

const { useState, useEffect, useRef, useMemo } = React;

const SECTIONS = [
  { id: 'cover',        label: '00 · Intro',       Component: () => <CoverSection /> },
  { id: 'brand',        label: '01 · Marque',      Component: () => <IntroSection /> },
  { id: 'logo',         label: '02 · Logo',        Component: () => <LogoSection /> },
  { id: 'colors',       label: '03 · Couleurs',    Component: () => <ColorsSection /> },
  { id: 'typography',   label: '04 · Typographie', Component: () => <TypographySection /> },
  { id: 'iconography',  label: '05 · Icônes',      Component: () => <IconographySection /> },
  { id: 'photography',  label: '06 · Photo',       Component: () => <PhotographySection /> },
  { id: 'ui',           label: '07 · UI Kit',      Component: () => <UIComponentsSection /> },
  { id: 'social',       label: '08 · Social',      Component: () => <SocialSection /> },
  { id: 'email',        label: '09 · Emailing',    Component: () => <EmailSection /> },
  { id: 'stationery',   label: '10 · Papeterie',   Component: () => <StationerySection /> },
  { id: 'applications', label: '11 · Applications',Component: () => <ApplicationsSection /> },
];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "electrique",
  "showGuides": false,
  "density": "confort"
}/*EDITMODE-END*/;

function App() {
  const [values, setValue] = useTweaks(TWEAK_DEFAULTS);
  const theme = values.direction;

  // Apply theme on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // scroll-spy
  const [active, setActive] = useState('cover');
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('section[id]').forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <ThemeCtx.Provider value={{ theme, setTheme: (v) => setValue('direction', v) }}>
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">
            <div className="nav-logo-mark">YK</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>YK Groupe</div>
              <div style={{ fontSize: 10.5, color: 'var(--muted)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Charte graphique · v1.0</div>
            </div>
          </div>
          <div className="nav-links">
            {SECTIONS.map(s => (
              <button
                key={s.id}
                className={`nav-link ${active === s.id ? 'is-active' : ''}`}
                onClick={() => scrollTo(s.id)}
              >{s.label}</button>
            ))}
          </div>
          <div className="nav-meta">
            <span className="nav-meta-dot" />
            <span>Mise à jour · avril 2026</span>
          </div>
        </div>
      </nav>

      <main className="page">
        {SECTIONS.map(({ id, Component }) => (
          <section id={id} key={id} className="section">
            <div className="section-inner">
              <Component />
            </div>
          </section>
        ))}

        <footer style={{ padding: '48px 72px', textAlign: 'center', color: 'var(--muted)', fontSize: 13, borderTop: '1px solid var(--border)' }}>
          © YK Groupe · Charte graphique 2026 · Gerzat — Clermont-Ferrand — Auvergne
        </footer>
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Direction créative" />
        <TweakRadio
          label="Palette"
          value={values.direction}
          onChange={(v) => setValue('direction', v)}
          options={[
            { value: 'electrique', label: 'Électrique' },
            { value: 'nuit',       label: 'Nuit' },
          ]}
        />
        <TweakSection label="Affichage" />
        <TweakToggle label="Repères grille" value={values.showGuides} onChange={(v) => setValue('showGuides', v)} />
        <TweakSelect
          label="Densité"
          value={values.density}
          onChange={(v) => setValue('density', v)}
          options={[
            { value: 'confort', label: 'Confort' },
            { value: 'compact', label: 'Compact' },
          ]}
        />
      </TweaksPanel>
    </ThemeCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
