(function () {
  "use strict";

  function atlasArt() {
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Atlas analytics dashboard preview">
  <defs>
    <pattern id="atlasGrid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0v32" fill="none" stroke="rgba(255,255,255,.045)"/>
    </pattern>
    <linearGradient id="atlasFill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#C9F56B" stop-opacity=".3"/>
      <stop offset="1" stop-color="#C9F56B" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="#0c0e10"/>
  <rect width="800" height="500" fill="url(#atlasGrid)"/>
  <rect width="800" height="64" fill="#101215"/>
  <line x1="0" y1="64" x2="800" y2="64" stroke="rgba(255,255,255,.08)"/>
  <circle cx="26" cy="32" r="4" fill="#3b3f46"/>
  <circle cx="42" cy="32" r="4" fill="#33373d"/>
  <circle cx="58" cy="32" r="4" fill="#33373d"/>
  <rect x="250" y="20" width="250" height="24" rx="12" fill="#191c20"/>
  <rect x="268" y="29" width="130" height="6" rx="3" fill="#3b3f46"/>
  <circle cx="692" cy="32" r="16" fill="#1d2025"/>
  <circle cx="692" cy="32" r="6" fill="#454a52"/>
  <rect width="176" height="500" fill="#0e1013"/>
  <line x1="176" y1="64" x2="176" y2="500" stroke="rgba(255,255,255,.07)"/>
  <rect x="24" y="90" width="128" height="32" rx="8" fill="rgba(201,245,107,.1)"/>
  <circle cx="42" cy="106" r="4" fill="#C9F56B"/>
  <rect x="56" y="101" width="74" height="8" rx="4" fill="#819a52"/>
  <g fill="#2b2f35">
    <circle cx="30" cy="142" r="4"/><rect x="44" y="135" width="80" height="8" rx="4"/>
    <circle cx="30" cy="172" r="4"/><rect x="44" y="165" width="64" height="8" rx="4"/>
    <circle cx="30" cy="202" r="4"/><rect x="44" y="195" width="90" height="8" rx="4"/>
  </g>
  <g fill="#22262b">
    <rect x="24" y="240" width="128" height="26" rx="6"/>
    <rect x="24" y="280" width="128" height="26" rx="6"/>
    <rect x="24" y="320" width="128" height="26" rx="6"/>
  </g>
  <rect x="24" y="414" width="128" height="52" rx="8" fill="#15181c"/>
  <rect x="38" y="426" width="70" height="6" rx="3" fill="#33373d"/>
  <rect x="38" y="440" width="46" height="6" rx="3" fill="#262a30"/>
  <text x="202" y="112" fill="#f2f1ec" font-family="Inter Tight, sans-serif" font-size="17" font-weight="500">Overview</text>
  <text x="202" y="134" fill="#73777e" font-family="JetBrains Mono, monospace" font-size="9">LAST 30 DAYS / ALL TEAMS</text>
  <rect x="610" y="92" width="150" height="28" rx="14" fill="#171a1e"/>
  <circle cx="630" cy="106" r="3" fill="#C9F56B"/>
  <rect x="642" y="102" width="70" height="6" rx="3" fill="#3b3f46"/>
  <rect x="200" y="156" width="168" height="96" rx="12" fill="#121418" stroke="rgba(255,255,255,.06)"/>
  <text x="218" y="182" fill="#73777e" font-family="JetBrains Mono, monospace" font-size="9">REVENUE</text>
  <text x="218" y="212" fill="#f2f1ec" font-family="Inter Tight, sans-serif" font-size="24" font-weight="500">$84.2k</text>
  <rect x="218" y="236" width="132" height="4" rx="2" fill="#24282e"/>
  <rect x="218" y="236" width="46" height="4" rx="2" fill="#C9F56B" opacity=".8"/>
  <rect x="376" y="156" width="168" height="96" rx="12" fill="#121418" stroke="rgba(255,255,255,.06)"/>
  <text x="394" y="182" fill="#73777e" font-family="JetBrains Mono, monospace" font-size="9">ACTIVE USERS</text>
  <text x="394" y="212" fill="#f2f1ec" font-family="Inter Tight, sans-serif" font-size="24" font-weight="500">12.8k</text>
  <rect x="394" y="236" width="132" height="4" rx="2" fill="#24282e"/>
  <rect x="394" y="236" width="110" height="4" rx="2" fill="#C9F56B" opacity=".55"/>
  <rect x="552" y="156" width="168" height="96" rx="12" fill="#121418" stroke="rgba(255,255,255,.06)"/>
  <text x="570" y="182" fill="#73777e" font-family="JetBrains Mono, monospace" font-size="9">UPTIME</text>
  <text x="570" y="212" fill="#f2f1ec" font-family="Inter Tight, sans-serif" font-size="24" font-weight="500">99.98%</text>
  <rect x="570" y="236" width="132" height="4" rx="2" fill="#24282e"/>
  <rect x="570" y="236" width="120" height="4" rx="2" fill="#C9F56B" opacity=".9"/>
  <rect x="200" y="274" width="528" height="184" rx="14" fill="#101216" stroke="rgba(255,255,255,.06)"/>
  <text x="220" y="302" fill="#a7a9ae" font-family="Inter Tight, sans-serif" font-size="12">Signals over time</text>
  <text x="700" y="302" fill="#63666d" font-family="JetBrains Mono, monospace" font-size="8" text-anchor="end">LAST 7 DAYS</text>
  <g stroke="rgba(255,255,255,.05)">
    <line x1="220" y1="330" x2="700" y2="330"/>
    <line x1="220" y1="360" x2="700" y2="360"/>
    <line x1="220" y1="390" x2="700" y2="390"/>
    <line x1="220" y1="420" x2="700" y2="420"/>
  </g>
  <path d="M220 424 C252 408 262 372 300 374 C338 376 348 334 386 338 C424 342 432 296 470 302 C508 308 516 344 554 340 C592 336 600 300 636 296 C656 293 672 288 692 292 L692 440 L220 440 Z" fill="url(#atlasFill)"/>
  <path d="M220 424 C252 408 262 372 300 374 C338 376 348 334 386 338 C424 342 432 296 470 302 C508 308 516 344 554 340 C592 336 600 300 636 296 C656 293 672 288 692 292" fill="none" stroke="#C9F56B" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="692" cy="292" r="4" fill="#C9F56B"/>
  <line x1="220" y1="440" x2="700" y2="440" stroke="rgba(255,255,255,.09)"/>
</svg>`;
  }

  function relayArt() {
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Relay collaborative design canvas preview">
  <defs>
    <pattern id="relayGrid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0H0v28" fill="none" stroke="rgba(255,255,255,.045)"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="#0c0e10"/>
  <rect width="800" height="500" fill="url(#relayGrid)"/>
  <rect x="64" y="56" width="672" height="388" rx="20" fill="#101216" stroke="rgba(255,255,255,.08)"/>
  <rect x="64" y="56" width="672" height="56" rx="20" fill="#14171b"/>
  <rect x="64" y="84" width="672" height="28" fill="#14171b"/>
  <line x1="64" y1="112" x2="736" y2="112" stroke="rgba(255,255,255,.07)"/>
  <circle cx="88" cy="84" r="4" fill="#3b3f46"/>
  <circle cx="104" cy="84" r="4" fill="#33373d"/>
  <circle cx="120" cy="84" r="4" fill="#33373d"/>
  <text x="400" y="90" text-anchor="middle" fill="#a0a3a9" font-family="JetBrains Mono, monospace" font-size="10">PRODUCT FLOW</text>
  <rect x="640" y="74" width="74" height="24" rx="12" fill="rgba(201,245,107,.08)" stroke="rgba(201,245,107,.3)"/>
  <text x="677" y="90" text-anchor="middle" fill="#C9F56B" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1">LIVE</text>
  <rect x="332" y="132" width="234" height="192" rx="12" fill="none" stroke="rgba(201,245,107,.55)" stroke-dasharray="5 6"/>
  <text x="342" y="152" fill="#C9F56B" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="1">LIVE SELECTION</text>
  <rect x="104" y="160" width="210" height="140" rx="14" fill="#16191d" stroke="rgba(255,255,255,.08)"/>
  <circle cx="126" cy="184" r="12" fill="#2b3037"/>
  <rect x="146" y="176" width="60" height="7" rx="3.5" fill="#3b4048"/>
  <rect x="146" y="189" width="40" height="5" rx="2.5" fill="#2a2e34"/>
  <rect x="124" y="210" width="170" height="6" rx="3" fill="#2c3036"/>
  <rect x="124" y="224" width="140" height="6" rx="3" fill="#262a30"/>
  <rect x="124" y="238" width="154" height="6" rx="3" fill="#262a30"/>
  <rect x="124" y="268" width="70" height="22" rx="6" fill="rgba(201,245,107,.1)"/>
  <text x="136" y="283" fill="#C9F56B" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing=".8">DESIGN</text>
  <rect x="344" y="144" width="210" height="170" rx="14" fill="#14171b" stroke="rgba(255,255,255,.08)"/>
  <text x="364" y="172" fill="#d8d9dd" font-family="Inter Tight, sans-serif" font-size="10" font-weight="500">Research synthesis</text>
  <text x="364" y="188" fill="#6d7178" font-family="JetBrains Mono, monospace" font-size="8">12 interviews · 3 weeks</text>
  <g>
    <rect x="364" y="210" width="170" height="54" rx="4" fill="#101317"/>
    <line x1="372" y1="254" x2="522" y2="254" stroke="rgba(255,255,255,.08)"/>
    <rect x="372" y="228" width="12" height="26" rx="2" fill="#C9F56B" opacity=".9"/>
    <rect x="392" y="218" width="12" height="36" rx="2" fill="#C9F56B" opacity=".7"/>
    <rect x="412" y="232" width="12" height="22" rx="2" fill="#C9F56B" opacity=".55"/>
    <rect x="432" y="206" width="12" height="48" rx="2" fill="#C9F56B" opacity=".85"/>
    <rect x="452" y="222" width="12" height="32" rx="2" fill="#C9F56B" opacity=".5"/>
    <rect x="472" y="214" width="12" height="40" rx="2" fill="#C9F56B" opacity=".75"/>
  </g>
  <rect x="104" y="344" width="290" height="112" rx="14" fill="#14171b" stroke="rgba(255,255,255,.08)"/>
  <text x="124" y="372" fill="#d8d9dd" font-family="Inter Tight, sans-serif" font-size="10" font-weight="500">Migration checklist</text>
  <circle cx="126" cy="392" r="6" fill="none" stroke="#3b4048" stroke-width="1.5"/>
  <rect x="142" y="388" width="120" height="6" rx="3" fill="#2c3036"/>
  <circle cx="126" cy="412" r="6" fill="rgba(201,245,107,.14)" stroke="#C9F56B" stroke-width="1.2"/>
  <path d="M123 412l2 2 4-5" fill="none" stroke="#C9F56B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="142" y="408" width="100" height="6" rx="3" fill="#262a30"/>
  <circle cx="126" cy="432" r="6" fill="none" stroke="#3b4048" stroke-width="1.5"/>
  <rect x="142" y="428" width="132" height="6" rx="3" fill="#2c3036"/>
  <rect x="574" y="320" width="120" height="140" rx="14" fill="#16191d" stroke="rgba(255,255,255,.08)"/>
  <circle cx="634" cy="348" r="14" fill="#2b3037"/>
  <rect x="616" y="372" width="36" height="5" rx="2.5" fill="#3b4048"/>
  <rect x="616" y="384" width="28" height="5" rx="2.5" fill="#2a2e34"/>
  <rect x="616" y="402" width="30" height="18" rx="4" fill="rgba(201,245,107,.12)"/>
  <g transform="translate(430 250) scale(1.4)">
    <path d="M0 0L0 18L5 12.5L8.5 19L12.5 17L9.5 10.5L16 9.5Z" fill="#C9F56B" stroke="#0b0c0d" stroke-width="1"/>
  </g>
  <g transform="translate(250 300) scale(1.25)">
    <path d="M0 0L0 18L5 12.5L8.5 19L12.5 17L9.5 10.5L16 9.5Z" fill="#F2F1EC" stroke="#0b0c0d" stroke-width="1"/>
  </g>
  <rect x="222" y="276" width="58" height="22" rx="11" fill="#F2F1EC"/>
  <text x="251" y="291" text-anchor="middle" fill="#0a0b05" font-family="Inter Tight, sans-serif" font-size="9" font-weight="600">Sam</text>
</svg>`;
  }

  function orbitArt() {
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Orbit API infrastructure network preview">
  <defs>
    <pattern id="orbitGrid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0v32" fill="none" stroke="rgba(255,255,255,.045)"/>
    </pattern>
    <linearGradient id="orbitGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C9F56B"/>
      <stop offset="1" stop-color="#8fbf4a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="#0c0e10"/>
  <rect width="800" height="500" fill="url(#orbitGrid)"/>
  <g stroke="rgba(255,255,255,.12)" stroke-width="1.2">
    <line x1="400" y1="222" x2="400" y2="138"/>
    <line x1="456" y1="236" x2="570" y2="163"/>
    <line x1="456" y1="264" x2="570" y2="323"/>
    <line x1="400" y1="278" x2="400" y2="362"/>
    <line x1="344" y1="264" x2="250" y2="323"/>
    <line x1="344" y1="236" x2="250" y2="213"/>
  </g>
  <g font-family="Inter Tight, sans-serif" font-size="9" fill="#a8abb1">
    <rect x="350" y="92" width="100" height="46" rx="10" fill="#14171b" stroke="#2b2f35"/>
    <text x="400" y="121" text-anchor="middle">gateway</text>
    <rect x="570" y="140" width="140" height="46" rx="10" fill="#14171b" stroke="#2b2f35"/>
    <text x="640" y="169" text-anchor="middle">workers</text>
    <rect x="570" y="300" width="140" height="46" rx="10" fill="#14171b" stroke="#2b2f35"/>
    <text x="640" y="329" text-anchor="middle">cache</text>
    <rect x="350" y="362" width="100" height="46" rx="10" fill="#14171b" stroke="#2b2f35"/>
    <text x="400" y="391" text-anchor="middle">db</text>
    <rect x="110" y="300" width="140" height="46" rx="10" fill="#14171b" stroke="#2b2f35"/>
    <text x="180" y="329" text-anchor="middle">queue</text>
    <rect x="110" y="190" width="140" height="46" rx="10" fill="#14171b" stroke="#2b2f35"/>
    <text x="180" y="219" text-anchor="middle">auth</text>
  </g>
  <rect x="340" y="222" width="120" height="56" rx="14" fill="rgba(201,245,107,.1)" stroke="url(#orbitGrad)" stroke-width="1.5"/>
  <text x="400" y="246" text-anchor="middle" fill="#C9F56B" font-family="Inter Tight, sans-serif" font-size="15" font-weight="500">API</text>
  <text x="400" y="260" text-anchor="middle" fill="#7f838a" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="1">GATEWAY</text>
  <rect x="110" y="90" width="90" height="28" rx="14" fill="#14171b" stroke="rgba(255,255,255,.08)"/>
  <text x="155" y="108" text-anchor="middle" fill="#8b8f97" font-family="JetBrains Mono, monospace" font-size="8">v2.4.1</text>
  <circle r="8" fill="rgba(201,245,107,.12)">
    <animateMotion dur="3.6s" repeatCount="indefinite" path="M400,240 C470,235 520,200 570,163"/>
  </circle>
  <circle r="3.5" fill="#C9F56B">
    <animateMotion dur="3.6s" repeatCount="indefinite" path="M400,240 C470,235 520,200 570,163"/>
  </circle>
  <circle r="7" fill="rgba(242,241,236,.1)">
    <animateMotion dur="5s" repeatCount="indefinite" path="M400,260 C440,300 460,330 400,362"/>
  </circle>
  <circle r="3" fill="#F2F1EC" opacity=".8">
    <animateMotion dur="5s" repeatCount="indefinite" path="M400,260 C440,300 460,330 400,362"/>
  </circle>
  <rect x="110" y="430" width="580" height="38" rx="19" fill="#111418" stroke="rgba(255,255,255,.06)"/>
  <circle cx="136" cy="449" r="4" fill="#C9F56B"/>
  <text x="150" y="453" fill="#9a9da3" font-family="Inter Tight, sans-serif" font-size="9">All systems operational · p95 42ms</text>
</svg>`;
  }

  window.Portfolio = window.Portfolio || {};
  window.Portfolio.artwork = {
    atlas: atlasArt,
    relay: relayArt,
    orbit: orbitArt
  };

})();
