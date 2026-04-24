/* global React */
const { useState, useEffect, useRef, createContext, useContext } = React;

// ---------- Theme context ----------
const ThemeCtx = createContext({ theme: 'electrique', setTheme: () => {} });
const useTheme = () => useContext(ThemeCtx);

// ---------- Small utility components ----------

function SectionHeader({ eyebrow, title, lead, kicker }) {
  return (
    <div style={{ marginBottom: 56 }}>
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
      <h2 className="section-title" dangerouslySetInnerHTML={{ __html: title }} />
      {lead && <p className="section-lead">{lead}</p>}
      {kicker && <div style={{ marginTop: 20 }}>{kicker}</div>}
    </div>
  );
}

function Swatch({ color, name, hex, usage, big, onDark }) {
  const lum = getLuminance(hex);
  const textOnSwatch = lum > 0.55 ? '#0A0E27' : '#FFFFFF';
  return (
    <div style={{
      borderRadius: 18,
      overflow: 'hidden',
      border: '1px solid var(--border)',
      background: 'var(--surface)',
      boxShadow: 'var(--shadow-xs)',
    }}>
      <div style={{
        background: color,
        height: big ? 180 : 120,
        display: 'flex',
        alignItems: 'flex-end',
        padding: 18,
        color: textOnSwatch,
        position: 'relative',
      }}>
        {name && <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em' }}>{name}</div>}
      </div>
      <div style={{ padding: '14px 18px' }}>
        <div className="mono" style={{ color: 'var(--ink)', fontWeight: 600, letterSpacing: 0 }}>{hex}</div>
        {usage && <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{usage}</div>}
      </div>
    </div>
  );
}

function getLuminance(hex) {
  const h = hex.replace('#','');
  const r = parseInt(h.substring(0,2), 16) / 255;
  const g = parseInt(h.substring(2,4), 16) / 255;
  const b = parseInt(h.substring(4,6), 16) / 255;
  const a = [r,g,b].map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4));
  return 0.2126*a[0] + 0.7152*a[1] + 0.0722*a[2];
}

// ---------- Logo SVG (marque reconstituée) ----------
// Used for templates / typo / mentions in text. For the actual hero we use the PNG.
function LogoMark({ size = 40, color = 'currentColor', accent = '#0047FF' }) {
  return (
    <svg viewBox="0 0 100 60" width={size} height={size*0.6} aria-hidden>
      <path d="M5 18 Q 40 2, 88 18 Q 55 14, 12 28 Z" fill={accent} opacity="0.9"/>
      <text x="8" y="52" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="36" fill={color} letterSpacing="-1">YK</text>
    </svg>
  );
}

// ---------- Generic icon set (stroke, for iconography section + UI) ----------
const strokeIcon = (path) => ({ size = 20, color = 'currentColor', stroke = 1.75 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {path}
  </svg>
);

const Icons = {
  cursor: strokeIcon(<><path d="M5 3l7 16 2.5-7L21 10.5 5 3z"/></>),
  search: strokeIcon(<><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></>),
  megaphone: strokeIcon(<><path d="M3 10v4l2 1v-6z"/><path d="M5 15l12 5V4L5 9"/><path d="M8 15v4a2 2 0 002 2h1v-5"/></>),
  chart: strokeIcon(<><path d="M4 20V6"/><path d="M10 20V10"/><path d="M16 20v-6"/><path d="M22 20V4"/></>),
  mail: strokeIcon(<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>),
  globe: strokeIcon(<><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></>),
  bolt: strokeIcon(<><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></>),
  target: strokeIcon(<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></>),
  heart: strokeIcon(<><path d="M20.8 8.6A5 5 0 0012 6a5 5 0 00-8.8 2.6C3.2 13 12 20 12 20s8.8-7 8.8-11.4z"/></>),
  sparkle: strokeIcon(<><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></>),
  users: strokeIcon(<><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3.5-6 7-6s7 2 7 6"/><circle cx="17" cy="7" r="3"/><path d="M15 13c4 0 7 2 7 6"/></>),
  layers: strokeIcon(<><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17l9 5 9-5"/></>),
  arrowRight: strokeIcon(<><path d="M5 12h14M13 6l6 6-6 6"/></>),
  check: strokeIcon(<><path d="M5 12l5 5 9-11"/></>),
  plus: strokeIcon(<><path d="M12 5v14M5 12h14"/></>),
  close: strokeIcon(<><path d="M6 6l12 12M18 6L6 18"/></>),
  play: strokeIcon(<><path d="M6 4l14 8-14 8V4z" fill="currentColor" stroke="none"/></>),
  shield: strokeIcon(<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/></>),
  sparkles2: strokeIcon(<><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z"/><path d="M19 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/></>),
  quote: strokeIcon(<><path d="M7 8c-2 1-3 3-3 6h3v4H4v-4"/><path d="M17 8c-2 1-3 3-3 6h3v4h-3v-4"/></>),
};

// expose globals for other files
Object.assign(window, {
  ThemeCtx, useTheme,
  SectionHeader, Swatch, getLuminance, LogoMark, Icons,
});
