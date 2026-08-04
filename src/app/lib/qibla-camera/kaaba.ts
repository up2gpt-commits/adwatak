/**
 * Kaaba SVG — static constant (not generated every render)
 */

export const KAABA_SVG_DATA = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1a2e"/><stop offset="100%" stop-color="#16213e"/></linearGradient>
    <linearGradient id="kaabaFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1a1a"/><stop offset="100%" stop-color="#0d0d0d"/></linearGradient>
    <linearGradient id="kaabaSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2a2a2a"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient>
    <linearGradient id="goldBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4A843"/><stop offset="50%" stop-color="#C9A952"/><stop offset="100%" stop-color="#B8952A"/></linearGradient>
    <linearGradient id="goldBandSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#A88328"/><stop offset="100%" stop-color="#8B6920"/></linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="rgba(255,215,0,0.4)"/><stop offset="100%" stop-color="rgba(255,215,0,0)"/></radialGradient>
  </defs>
  <rect width="240" height="300" fill="url(#sky)"/>
  <rect x="0" y="240" width="240" height="60" fill="#2c1810"/>
  <rect x="0" y="238" width="240" height="4" fill="#5c4030"/>
  <ellipse cx="120" cy="120" rx="100" ry="100" fill="url(#glow)"/>
  <polygon points="175,70 220,100 220,225 175,235" fill="url(#kaabaSide)"/>
  <polygon points="120,72 175,70 220,100 165,108" fill="#3a3a3a"/>
  <polygon points="20,72 120,72 165,108 65,115" fill="#222"/>
  <rect x="20" y="75" width="155" height="160" rx="2" fill="url(#kaabaFront)"/>
  <rect x="20" y="115" width="155" height="14" fill="url(#goldBand)"/>
  <rect x="20" y="117" width="155" height="2" fill="rgba(255,255,255,0.1)"/>
  <polygon points="175,115 220,145 220,159 175,129" fill="url(#goldBandSide)"/>
  <rect x="115" y="140" width="42" height="65" rx="3" fill="url(#goldBand)"/>
  <rect x="120" y="148" width="32" height="50" rx="2" fill="#1a1a1a" opacity="0.3"/>
  <rect x="120" y="148" width="32" height="2" fill="rgba(255,215,0,0.5)"/>
  <circle cx="125" cy="175" r="2" fill="#B8952A"/>
  <ellipse cx="32" cy="145" rx="8" ry="10" fill="#111"/>
  <ellipse cx="32" cy="145" rx="6" ry="8" fill="#222"/>
  <ellipse cx="32" cy="145" rx="3" ry="5" fill="#333"/>
  <ellipse cx="32" cy="145" rx="10" ry="12" fill="none" stroke="#A0A0A0" stroke-width="1.5"/>
</svg>`)}`;
