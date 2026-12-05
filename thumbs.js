/* =====================================================================
   THUMBNAILS: small drawings shown at the top of each card.
   Keyed by the item's url. Items without a drawing get a plain
   pattern in their topic color, so this file is optional to update.
   Each drawing is SVG on a 160 x 90 canvas.
   ===================================================================== */
const THUMBS = {
"sims/experimental-design/": `
  <rect x="0" y="62" width="160" height="28" fill="#c9b28a"/>
  <g fill="#7a5a3a"><rect x="18" y="52" width="22" height="14" rx="2"/><rect x="46" y="52" width="22" height="14" rx="2"/><rect x="92" y="52" width="22" height="14" rx="2"/><rect x="120" y="52" width="22" height="14" rx="2"/></g>
  <g stroke="#3f8f3a" stroke-width="3"><line x1="29" y1="52" x2="29" y2="32"/><line x1="57" y1="52" x2="57" y2="30"/><line x1="103" y1="52" x2="103" y2="18"/><line x1="131" y1="52" x2="131" y2="14"/></g>
  <g fill="#6fbf5a"><ellipse cx="24" cy="36" rx="6" ry="3"/><ellipse cx="62" cy="34" rx="6" ry="3"/><ellipse cx="97" cy="24" rx="7" ry="3"/><ellipse cx="137" cy="20" rx="7" ry="3"/></g>
  <text x="43" y="84" font-size="10" text-anchor="middle" fill="#3b2f20" font-family="sans-serif">control</text><text x="117" y="84" font-size="10" text-anchor="middle" fill="#3b2f20" font-family="sans-serif">fertilizer</text>`,
"sims/alternation-generations/": `
  <path d="M80 12 A33 33 0 0 0 80 78" fill="none" stroke="#2563eb" stroke-width="8" opacity=".35"/><path d="M80 12 A33 33 0 0 1 80 78" fill="none" stroke="#d97706" stroke-width="8" opacity=".35"/>
  <g stroke-width="3" fill="#fff"><circle cx="47" cy="45" r="11" stroke="#2563eb"/><circle cx="113" cy="45" r="11" stroke="#d97706"/><circle cx="80" cy="12" r="8" stroke="#d97706"/><circle cx="80" cy="78" r="8" stroke="#2563eb"/></g>
  <text x="47" y="49" font-size="10" text-anchor="middle" fill="#2563eb" font-weight="bold" font-family="sans-serif">2n</text><text x="113" y="49" font-size="10" text-anchor="middle" fill="#d97706" font-weight="bold" font-family="sans-serif">n</text>`,
"sims/mitosis-root-tip/": `
  <rect x="8" y="14" width="68" height="62" fill="#f3e3c8" stroke="#8a6a3a" stroke-width="2"/><rect x="84" y="14" width="68" height="62" fill="#f3e3c8" stroke="#8a6a3a" stroke-width="2"/>
  <g stroke-width="4" stroke-linecap="round"><path d="M42 26 v8 M42 40 v8 M42 54 v8" stroke="#2563eb"/><path d="M38 30 l8 0 M38 44 l8 0 M38 58 l8 0" stroke="#dc2626"/></g>
  <line x1="118" y1="16" x2="118" y2="74" stroke="#8a6a3a" stroke-width="3"/><ellipse cx="101" cy="45" rx="11" ry="10" fill="#e6c9a0" stroke="#7a4f2a"/><ellipse cx="135" cy="45" rx="11" ry="10" fill="#e6c9a0" stroke="#7a4f2a"/>`,
"sims/mendel-genetics/": `
  <g stroke="#0f766e" stroke-width="1.5" fill="#fff"><rect x="40" y="10" width="40" height="35"/><rect x="80" y="10" width="40" height="35"/><rect x="40" y="45" width="40" height="35"/><rect x="80" y="45" width="40" height="35"/></g>
  <g font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#1f2937"><text x="60" y="32">PP</text><text x="100" y="32">Pp</text><text x="60" y="67">Pp</text><text x="100" y="67">pp</text></g>
  <g fill="#7e3fa8"><circle cx="18" cy="30" r="6"/><circle cx="142" cy="30" r="6"/></g><g fill="#f4f0e8" stroke="#555"><circle cx="142" cy="62" r="6"/></g><circle cx="18" cy="62" r="6" fill="#7e3fa8"/>`,
"sims/meristems-growth/": `
  <rect x="0" y="66" width="160" height="24" fill="#c9b28a"/><line x1="0" y1="34" x2="160" y2="34" stroke="#9ca3af" stroke-dasharray="4 3"/>
  <line x1="45" y1="66" x2="45" y2="18" stroke="#5f8f2f" stroke-width="4"/><g fill="#7cb342"><ellipse cx="35" cy="30" rx="10" ry="3.5"/><ellipse cx="55" cy="44" rx="10" ry="3.5"/><ellipse cx="35" cy="56" rx="10" ry="3.5"/></g>
  <circle cx="45" cy="18" r="4" fill="#dc2626"/><g fill="#f59e0b"><circle cx="49" cy="30" r="2.5"/><circle cx="41" cy="44" r="2.5"/></g>
  <g fill="#4d8a2f"><path d="M110 66 L104 26 L114 66Z"/><path d="M114 66 L122 30 L118 66Z"/><path d="M118 66 L132 36 L121 66Z"/></g><g fill="#7c3aed"><circle cx="110" cy="62" r="2.5"/><circle cx="117" cy="62" r="2.5"/></g>`,
"sims/land-plant-evolution/": `
  <g stroke="#1f2937" stroke-width="3" stroke-linecap="round" fill="none"><path d="M14 82 L146 30"/><path d="M30 76 L22 12"/><path d="M58 65 L50 12"/><path d="M86 54 L80 12"/><path d="M112 44 L108 12"/><path d="M138 33 L138 12"/></g>
  <g fill="#c2410c"><circle cx="44" cy="70" r="4"/><circle cx="72" cy="59" r="4"/><circle cx="99" cy="49" r="4"/><circle cx="125" cy="38" r="4"/></g>
  <path d="M136 10 q-6 -6 0 -8 q6 2 0 8" fill="#f2a0bd"/>`,
"sims/flower-to-fruit/": `
  <line x1="50" y1="88" x2="50" y2="58" stroke="#4d7c2a" stroke-width="4"/><path d="M50 58 C20 46 22 22 38 24 Z" fill="#f2a0bd"/><path d="M50 58 C80 46 78 22 62 24 Z" fill="#f2a0bd"/>
  <ellipse cx="50" cy="50" rx="10" ry="12" fill="#9acd6a" stroke="#4d7c2a"/><rect x="47" y="18" width="6" height="22" fill="#9acd6a"/><ellipse cx="50" cy="18" rx="9" ry="4" fill="#6a9f3a"/>
  <path d="M74 45 h16 m-5 -5 l5 5 l-5 5" stroke="#6b7280" stroke-width="2.5" fill="none"/><circle cx="122" cy="46" r="24" fill="#d9483b"/><g fill="#5b3a1e"><ellipse cx="114" cy="40" rx="3" ry="2"/><ellipse cx="130" cy="40" rx="3" ry="2"/><ellipse cx="114" cy="52" rx="3" ry="2"/><ellipse cx="130" cy="52" rx="3" ry="2"/></g>`,
"sims/woody-stem/": `
  <circle cx="80" cy="45" r="40" fill="#5a3d27"/><circle cx="80" cy="45" r="34" fill="#9c7a4a"/><circle cx="80" cy="45" r="32" fill="#16a34a"/>
  <g stroke="#7b5a30" stroke-width="1.6" fill="#e9cf9a"><circle cx="80" cy="45" r="31"/><circle cx="80" cy="45" r="26"/><circle cx="80" cy="45" r="22"/><circle cx="80" cy="45" r="20"/><circle cx="80" cy="45" r="18.5"/></g>
  <circle cx="80" cy="45" r="15" fill="#8a5a2b"/><circle cx="80" cy="45" r="3" fill="#d8c7a0"/>`,
"sims/root-uptake/": `
  <rect x="0" y="0" width="34" height="90" fill="#c9b28a"/><rect x="128" y="0" width="32" height="90" fill="#dbeafe"/>
  <g fill="#eef6e4" stroke="#a6b88a" stroke-width="2.5"><rect x="36" y="6" width="22" height="36" rx="4"/><rect x="60" y="6" width="22" height="36" rx="4"/><rect x="84" y="6" width="22" height="36" rx="4"/><rect x="36" y="48" width="22" height="36" rx="4"/><rect x="60" y="48" width="22" height="36" rx="4"/><rect x="84" y="48" width="22" height="36" rx="4"/></g>
  <g fill="#e6dcc0" stroke="#a6b88a" stroke-width="2.5"><rect x="108" y="6" width="18" height="36" rx="4"/><rect x="108" y="48" width="18" height="36" rx="4"/></g><rect x="110" y="42" width="14" height="5" fill="#b45309"/>
  <g fill="#3b82f6"><circle cx="20" cy="24" r="3"/><circle cx="70" cy="24" r="3"/><circle cx="144" cy="40" r="3"/></g><circle cx="94" cy="45" r="3.5" fill="#16a34a"/><circle cx="104" cy="45" r="3.5" fill="#dc2626"/>`,
"sims/tropisms-auxin/": `
  <rect x="0" y="72" width="160" height="18" fill="#c9b28a"/><circle cx="138" cy="20" r="11" fill="#fbbf24"/>
  <path d="M62 72 Q60 40 84 24" fill="none" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
  <g fill="#f59e0b"><circle cx="54" cy="62" r="2.4"/><circle cx="54" cy="52" r="2.4"/><circle cx="56" cy="42" r="2.4"/><circle cx="62" cy="33" r="2.4"/></g>
  <g stroke="#fbbf24" stroke-dasharray="4 4" stroke-width="1.5"><line x1="124" y1="22" x2="94" y2="28"/><line x1="124" y1="30" x2="94" y2="38"/></g>`,
"sims/rain-shadow/": `
  <rect width="160" height="90" fill="#e0f2fe"/><path d="M0 80 L10 80 Q24 56 36 76 L70 76 Q98 70 120 22 L134 58 L160 60 L160 90 L0 90Z" fill="#4f7f3a"/><path d="M120 22 L134 58 L160 60 L160 90 L122 90Z" fill="#c2b48a"/>
  <g fill="#fff" stroke="#94a3b8"><circle cx="96" cy="26" r="8"/><circle cx="106" cy="22" r="9"/><circle cx="88" cy="30" r="6"/></g><g stroke="#3b82f6" stroke-width="2"><line x1="92" y1="38" x2="90" y2="44"/><line x1="100" y1="38" x2="98" y2="44"/><line x1="108" y1="36" x2="106" y2="42"/></g>
  <path d="M8 44 h22 m-5 -5 l5 5 l-5 5" stroke="#64748b" stroke-width="2" fill="none"/>`,
"sims/farm-manager/": `
  <rect width="160" height="90" fill="#eef6e4"/><g stroke="#c8d6bc"><line x1="20" y1="10" x2="20" y2="76"/><line x1="20" y1="76" x2="150" y2="76"/></g>
  <polyline points="24,30 44,34 64,40 84,52 104,58 124,62 144,70" fill="none" stroke="#8b5a2b" stroke-width="3"/><polyline points="24,40 44,36 64,32 84,30 104,26 124,24 144,20" fill="none" stroke="#15803d" stroke-width="3"/>
  <g stroke="#ca8a04" stroke-width="2"><line x1="30" y1="88" x2="30" y2="80"/><line x1="40" y1="88" x2="40" y2="80"/><line x1="50" y1="88" x2="50" y2="80"/><line x1="60" y1="88" x2="60" y2="80"/></g>`,
"sims/invasion-spread/": `
  <rect width="160" height="90" fill="#9ab973"/><rect x="0" y="40" width="160" height="10" fill="#9ca3af"/><rect x="108" y="0" width="10" height="90" fill="#9ca3af"/>
  <g fill="#ca8a04"><rect x="8" y="28" width="12" height="12"/><rect x="20" y="28" width="12" height="12"/><rect x="8" y="50" width="12" height="12"/><rect x="20" y="16" width="12" height="12"/></g>
  <g fill="#facc15"><rect x="32" y="28" width="12" height="12"/><rect x="56" y="50" width="12" height="12"/><rect x="92" y="28" width="12" height="12"/><rect x="118" y="62" width="12" height="12"/><rect x="32" y="62" width="12" height="12"/></g>`,
"sims/plants-on-the-move/": `
  <rect width="160" height="90" fill="#e0f2fe"/><clipPath id="pmc"><path d="M6 88 Q60 70 118 10 L150 88Z"/></clipPath>
  <g clip-path="url(#pmc)"><rect y="0" width="160" height="26" fill="#c7d0c8"/><rect y="26" width="160" height="16" fill="#7d9b7a"/><rect y="42" width="160" height="16" fill="#2d5a3d"/><rect y="58" width="160" height="16" fill="#4f7f3a"/><rect y="74" width="160" height="16" fill="#c9b458"/></g>
  <path d="M6 88 Q60 70 118 10 L150 88Z" fill="none" stroke="#3f3a30" stroke-width="1.5"/><path d="M30 50 v-20 m-6 6 l6 -6 l6 6" stroke="#dc2626" stroke-width="3" fill="none"/>`,
"sims/species-distribution/": `
  <rect x="0" y="0" width="160" height="90" fill="#cfe3ef"/>
  <path d="M46.7 4.9 L75.4 4.9 L75.4 30.5 L112.1 64.6 L112.3 65.5 L115.5 70.9 L113.5 72.5 L112.8 76.6 L111.4 81.7 L111.5 84.1 L95.1 85.7 L94.2 83.9 L94.2 81.7 L93.2 79.6 L91.1 77.6 L89.4 76.3 L87.1 75.7 L86.3 74.0 L85.5 72.8 L83.6 73.2 L80.9 71.9 L78.2 69.8 L75.4 69.3 L72.2 69.3 L71.1 68.3 L71.3 64.6 L69.6 61.2 L66.5 59.0 L62.4 53.5 L62.1 51.4 L63.1 49.3 L61.8 47.9 L59.0 45.9 L58.3 43.3 L58.3 40.9 L56.6 39.9 L54.9 39.0 L54.9 36.5 L52.9 34.3 L50.1 30.9 L49.5 26.6 L49.1 23.2 L47.4 21.1 L45.4 18.2 L46.7 15.5 L47.4 13.4 L47.1 10.0 L46.7 7.0 L46.7 4.9Z" fill="#efe6cf" stroke="#5a5a5a" stroke-width="1.2"/>
  <path d="M59.7 11.7 L57.7 20.2 L60.4 28.8 L64.5 36.5 L67.2 42.4 L71.3 49.3 L75.4 56.1 L80.2 62.1" fill="none" stroke="#3f8f68" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
  <path d="M66.5 19.4 L68.6 27.9 L72.0 36.5 L75.4 44.1 L80.2 51.8 L83.6 60.4" fill="none" stroke="#3f8f68" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
  <g fill="#111" stroke="#fff" stroke-width="1.2"><circle cx="59" cy="17" r="2.6"/><circle cx="69" cy="34" r="2.6"/><circle cx="76" cy="46" r="2.6"/><circle cx="69" cy="51" r="2.6"/></g>
  <g transform="translate(122 22)"><circle cx="0" cy="0" r="9" fill="#7f9f97"/><circle cx="8" cy="3" r="7" fill="#7f9f97"/><circle cx="-7" cy="4" r="6" fill="#9cb8b0"/><rect x="-1.5" y="6" width="4" height="12" fill="#6b5b4e"/></g>`,
"sims/osmosis/": `
  <rect x="22" y="14" width="116" height="64" rx="4" fill="#fff" stroke="#0f5e57" stroke-width="2.5"/>
  <rect x="24" y="44" width="54" height="32" fill="#9fd8e8"/><rect x="82" y="30" width="54" height="46" fill="#9fd8e8"/>
  <line x1="80" y1="14" x2="80" y2="78" stroke="#0f5e57" stroke-width="2" stroke-dasharray="4 3"/>
  <g fill="#e07a2e"><circle cx="96" cy="52" r="3"/><circle cx="112" cy="62" r="3"/><circle cx="124" cy="46" r="3"/><circle cx="104" cy="70" r="3"/><circle cx="44" cy="62" r="3"/></g>
  <path d="M60 36 q14 -10 30 0" fill="none" stroke="#1d6fb8" stroke-width="2.5"/>
  <path d="M86 32 l6 4 l-7 3" fill="none" stroke="#1d6fb8" stroke-width="2.5"/>`,
"sims/plant-cell-tonicity/": `
  <g stroke="#2f6b3a" stroke-width="2.5" fill="#e6f4dc">
    <rect x="10" y="20" width="40" height="52" rx="5"/><rect x="60" y="20" width="40" height="52" rx="5"/><rect x="110" y="20" width="40" height="52" rx="5"/></g>
  <rect x="13" y="23" width="34" height="46" rx="4" fill="#7cc36a"/>
  <rect x="66" y="27" width="28" height="38" rx="8" fill="#9fcf8c"/>
  <ellipse cx="130" cy="46" rx="11" ry="15" fill="#9fcf8c"/>
  <g fill="#2f6b3a"><circle cx="22" cy="34" r="3"/><circle cx="38" cy="56" r="3"/><circle cx="76" cy="40" r="2.6"/><circle cx="85" cy="54" r="2.6"/><circle cx="127" cy="42" r="2.3"/><circle cx="133" cy="51" r="2.3"/></g>`,
"sims/photosynthesis-pathways/": `
  <circle cx="34" cy="26" r="13" fill="#f4b62a"/>
  <g stroke="#f4b62a" stroke-width="3" stroke-linecap="round"><line x1="34" y1="4" x2="34" y2="9"/><line x1="12" y1="26" x2="17" y2="26"/><line x1="18" y1="10" x2="21" y2="13"/><line x1="50" y1="10" x2="47" y2="13"/><line x1="18" y1="42" x2="21" y2="39"/></g>
  <path d="M60 74 C60 40 100 18 146 20 C140 56 110 78 60 74Z" fill="#5aa64a" stroke="#2f6b3a" stroke-width="2.5"/>
  <path d="M62 72 C90 56 116 38 140 24" stroke="#2f6b3a" stroke-width="2" fill="none"/>
  <text x="66" y="40" font-size="12" font-weight="700" fill="#2f6b3a" font-family="sans-serif">CO₂</text>`,
"sims/plant-water-potential/": `
  <rect x="0" y="58" width="160" height="32" fill="#a77a4f"/>
  <path d="M80 58 V22" stroke="#3b7a2a" stroke-width="4"/>
  <path d="M80 34 C64 30 56 20 56 12 C68 14 78 22 80 34Z M80 28 C96 24 104 14 106 6 C92 8 82 16 80 28Z" fill="#5aa64a"/>
  <path d="M80 58 L66 82 M80 58 L94 84 M80 62 L80 86 M72 70 L60 74" stroke="#e8d3b0" stroke-width="2.5" fill="none"/>
  <g stroke="#1d6fb8" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M110 80 V40 M104 48 L110 40 L116 48"/><path d="M118 14 q6 -6 12 0" /><path d="M124 22 q6 -6 12 0"/></g>`,
"sims/soil-water/": `
  <rect x="0" y="10" width="160" height="20" fill="#6e4a2c"/><rect x="0" y="30" width="160" height="26" fill="#946740"/><rect x="0" y="56" width="160" height="34" fill="#b88b5c"/>
  <g fill="#7cc4ec"><path d="M30 34 q5 8 0 12 q-5 -4 0 -12Z"/><path d="M76 44 q5 8 0 12 q-5 -4 0 -12Z"/><path d="M120 62 q5 8 0 12 q-5 -4 0 -12Z"/><path d="M50 66 q5 8 0 12 q-5 -4 0 -12Z"/><path d="M104 18 q5 8 0 12 q-5 -4 0 -12Z"/></g>
  <g fill="#5aa64a"><path d="M20 10 l4 -8 l4 8Z"/><path d="M60 10 l4 -10 l4 10Z"/><path d="M130 10 l4 -7 l4 7Z"/></g>`,
"sims/soil-cation-exchange/": `
  <ellipse cx="80" cy="46" rx="44" ry="18" fill="#c99a63" stroke="#7a5532" stroke-width="2.5"/>
  <g fill="#7a5532" font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle"><text x="62" y="51">−</text><text x="80" y="51">−</text><text x="98" y="51">−</text></g>
  <g font-family="sans-serif" font-size="10" font-weight="700" text-anchor="middle">
    <circle cx="30" cy="22" r="10" fill="#1d6fb8"/><text x="30" y="26" fill="#fff">Ca</text>
    <circle cx="80" cy="14" r="9" fill="#e07a2e"/><text x="80" y="18" fill="#fff">K</text>
    <circle cx="130" cy="24" r="10" fill="#6b3fa0"/><text x="130" y="28" fill="#fff">Mg</text>
    <circle cx="44" cy="76" r="9" fill="#c0392b"/><text x="44" y="80" fill="#fff">H</text>
    <circle cx="116" cy="76" r="9" fill="#1d6fb8"/><text x="116" y="80" fill="#fff">Na</text></g>`,
"sims/soil-ph/": `
  <defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#d63b2f"/><stop offset=".3" stop-color="#f1a33a"/><stop offset=".5" stop-color="#e9df4a"/><stop offset=".7" stop-color="#5bb85d"/><stop offset="1" stop-color="#3b4fb8"/></linearGradient></defs>
  <rect x="14" y="54" width="132" height="16" rx="8" fill="url(#phg)"/>
  <path d="M60 50 l6 -10 l6 10Z" fill="#3a2a1c"/>
  <g font-family="sans-serif" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">
    <circle cx="34" cy="24" r="10" fill="#c0392b"/><text x="34" y="28">H⁺</text>
    <circle cx="66" cy="18" r="10" fill="#c0392b"/><text x="66" y="22">H⁺</text>
    <circle cx="112" cy="26" r="10" fill="#3b4fb8"/><text x="112" y="30">OH</text></g>`,
"sims/nutrient-deficiency/": `
  <rect x="0" y="74" width="160" height="16" fill="#8a6542"/>
  <path d="M80 74 V10" stroke="#4a8638" stroke-width="3.5"/>
  <path d="M80 62 C66 70 44 68 30 58 C46 48 66 52 80 62Z" fill="#e2d046" stroke="#2f6b3a" stroke-width="1.5"/>
  <path d="M80 62 L32 58 M66 64 L60 57 M54 63 L50 56 M66 60 L62 66 M54 61 L50 66" stroke="#4e983e" stroke-width="2.2" fill="none"/>
  <path d="M80 48 C94 56 116 54 128 44 C112 34 94 38 80 48Z" fill="#e2d046" stroke="#2f6b3a" stroke-width="1.5"/>
  <path d="M80 48 L126 44 M96 50 L100 43 M108 49 L112 43 M96 46 L100 53 M108 46 L112 52" stroke="#4e983e" stroke-width="2.2" fill="none"/>
  <path d="M80 32 C70 36 56 34 48 26 C58 20 72 22 80 32Z M80 20 C88 22 100 18 104 10 C94 6 84 10 80 20Z" fill="#4e983e" stroke="#2f6b3a" stroke-width="1.5"/>
  <path d="M142 66 V16 M136 24 L142 14 L148 24" stroke="#0e7c6b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g fill="#0e7c6b" stroke="#fff" stroke-width="1"><circle cx="80" cy="58" r="3"/><circle cx="80" cy="40" r="3"/><circle cx="80" cy="26" r="3"/></g>`,
"sims/population-growth/": `
  <path d="M18 78 H150 M18 78 V10" stroke="#3b4a3d" stroke-width="2"/>
  <line x1="18" y1="24" x2="150" y2="24" stroke="#888" stroke-dasharray="4 3"/>
  <path d="M18 76 C70 74 92 50 104 10" stroke="#c0392b" stroke-width="3" fill="none"/>
  <path d="M18 76 C60 72 72 28 100 26 S140 24 150 24" stroke="#2f6b3a" stroke-width="3" fill="none"/>
  <text x="152" y="22" font-size="11" font-weight="700" fill="#3b4a3d" font-family="sans-serif" text-anchor="end">K</text>`,
"sims/mark-recapture/": `
  <rect x="0" y="0" width="160" height="90" fill="#7fb6c9" opacity=".55"/>
  <g fill="#e0913a"><path d="M24 34 q18 -14 36 0 q-18 14 -36 0Z M60 34 l10 -8 v16Z"/><path d="M90 60 q18 -14 36 0 q-18 14 -36 0Z M126 60 l10 -8 v16Z"/></g>
  <g fill="#7c8aa0"><path d="M84 24 q14 -10 28 0 q-14 10 -28 0Z M112 24 l8 -6 v12Z"/><path d="M20 68 q14 -10 28 0 q-14 10 -28 0Z M48 68 l8 -6 v12Z"/></g>
  <g fill="#fff" stroke="#c0392b" stroke-width="2"><circle cx="40" cy="34" r="4"/><circle cx="106" cy="60" r="4"/></g>
  <g fill="#1e2a20"><circle cx="30" cy="32" r="1.6"/><circle cx="96" cy="58" r="1.6"/></g>`,
"sims/stage-sensitivity/": `
  <rect x="0" y="62" width="160" height="28" fill="#ead9a8"/><path d="M0 62 q40 -8 80 0 t80 0" fill="#7fc4d8"/>
  <g fill="#fff" stroke="#c7b48a"><ellipse cx="18" cy="76" rx="5" ry="5"/><ellipse cx="28" cy="78" rx="5" ry="5"/><ellipse cx="23" cy="70" rx="5" ry="5"/></g>
  <ellipse cx="62" cy="76" rx="8" ry="5" fill="#5f7d4a"/>
  <g transform="translate(116 34)"><ellipse cx="0" cy="0" rx="24" ry="17" fill="#6b8a4a" stroke="#3f5a2a" stroke-width="2.5"/>
    <path d="M-12 -8 h24 M-16 2 h32 M-10 11 h20 M0 -16 v32" stroke="#3f5a2a" stroke-width="1.6"/>
    <ellipse cx="28" cy="-2" rx="8" ry="6" fill="#8aa56a"/><path d="M-20 12 l-10 8 M18 12 l10 8 M-18 -12 l-10 -8 M18 -12 l10 -8" stroke="#8aa56a" stroke-width="5" stroke-linecap="round"/></g>`,
"sims/lotka-volterra/": `
  <path d="M10 80 H150" stroke="#3b4a3d" stroke-width="2"/>
  <path d="M10 60 C25 20 35 20 50 50 S75 80 90 40 S115 10 130 50 S145 70 150 55" stroke="#2f6b3a" stroke-width="3" fill="none"/>
  <path d="M10 72 C30 70 38 40 56 34 S80 70 96 66 S120 30 136 30 S148 52 150 60" stroke="#c0392b" stroke-width="3" fill="none"/>
  <g font-family="sans-serif" font-size="10" font-weight="700"><text x="14" y="16" fill="#2f6b3a">prey</text><text x="50" y="16" fill="#c0392b">predator</text></g>`,
"sims/trophic-cascade/": `
  <g stroke="#3f8a34" stroke-width="3" stroke-linecap="round" fill="none"><path d="M14 88 q4 -30 -2 -50"/><path d="M26 88 q2 -36 8 -60"/><path d="M38 88 q-2 -24 4 -44"/><path d="M134 88 q-2 -30 4 -54"/><path d="M146 88 q4 -26 -2 -46"/></g>
  <g transform="translate(70 58)"><path d="M0 0 q14 -12 34 -4 q-6 10 -30 8Z" fill="#7da33c" stroke="#4a6a1e" stroke-width="1.5"/><path d="M26 -2 l10 -16 l8 20 M14 2 l-6 12 M22 2 l4 12" stroke="#4a6a1e" stroke-width="2" fill="none"/><circle cx="31" cy="-4" r="1.6" fill="#1e2a20"/></g>
  <g transform="translate(92 22)"><line x1="0" y1="-22" x2="0" y2="-6" stroke="#999" stroke-width="1"/><ellipse cx="0" cy="4" rx="8" ry="9" fill="#5a3b26"/><circle cx="0" cy="-6" r="5" fill="#3d2818"/>
    <g stroke="#3d2818" stroke-width="2" fill="none"><path d="M-6 0 l-12 -8 M-6 4 l-14 2 M-6 8 l-12 10 M6 0 l12 -8 M6 4 l14 2 M6 8 l12 10"/></g></g>`,
"sims/hawk-dove/": `
  <g transform="translate(46 50)"><path d="M-26 6 C-10 -14 10 -14 24 -4 L36 -8 L28 4 C16 16 -10 18 -26 6Z" fill="#8a5a2b"/><path d="M-6 -6 L-28 -30 L8 -10Z" fill="#6b4420"/><path d="M28 -6 l10 2 l-8 6Z" fill="#f2b33a"/><circle cx="24" cy="-4" r="2" fill="#fff"/></g>
  <g transform="translate(118 54)"><path d="M26 6 C10 -12 -10 -12 -22 -2 L-30 -4 L-24 6 C-14 16 10 18 26 6Z" fill="#c9ccd6"/><path d="M4 -4 L20 -24 L-6 -8Z" fill="#a9adbb"/><path d="M-28 -2 l-6 2 l6 3Z" fill="#e8a27a"/><circle cx="-20" cy="-2" r="2" fill="#1e2a20"/></g>
  <text x="80" y="22" font-family="sans-serif" font-size="16" font-weight="800" fill="#c0392b" text-anchor="middle">VS</text>`,
"sims/species-diversity/": `
  <g fill="#2f6b3a"><rect x="16" y="20" width="14" height="60" rx="2"/></g><rect x="36" y="38" width="14" height="42" rx="2" fill="#4c8f3c"/><rect x="56" y="50" width="14" height="30" rx="2" fill="#7cb342"/><rect x="76" y="60" width="14" height="20" rx="2" fill="#c0ca33"/><rect x="96" y="66" width="14" height="14" rx="2" fill="#f4b62a"/><rect x="116" y="72" width="14" height="8" rx="2" fill="#e07a2e"/><rect x="136" y="75" width="14" height="5" rx="2" fill="#c0392b"/>
  <path d="M12 80 H154" stroke="#3b4a3d" stroke-width="2"/>
  <text x="150" y="30" font-family="serif" font-style="italic" font-size="22" font-weight="700" fill="#1f4a28" text-anchor="end">H′</text>`,
"sims/energy-flow/": `
  <path d="M20 82 H140 L128 64 H32Z" fill="#5aa64a"/><path d="M34 62 H126 L114 46 H46Z" fill="#c0ca33"/><path d="M48 44 H112 L100 28 H60Z" fill="#f4b62a"/><path d="M62 26 H98 L80 6Z" fill="#e07a2e"/>
  <g fill="#fff" opacity=".9"><circle cx="50" cy="74" r="2"/><circle cx="70" cy="72" r="2"/><circle cx="96" cy="75" r="2"/><circle cx="112" cy="71" r="2"/><circle cx="72" cy="54" r="2"/><circle cx="92" cy="55" r="2"/><circle cx="80" cy="37" r="2"/></g>
  <g stroke="#c0392b" stroke-width="2" fill="none" stroke-linecap="round"><path d="M132 52 q8 -6 14 0"/><path d="M118 34 q8 -6 14 0"/></g>`,
"sims/succession/": `
  <path d="M0 70 L30 40 L52 58 L84 22 L118 56 L140 38 L160 54 V90 H0Z" fill="#b8c4cf"/>
  <rect x="0" y="72" width="160" height="18" fill="#c9b27c"/>
  <ellipse cx="20" cy="74" rx="10" ry="4" fill="#7c8a8a"/>
  <g fill="#9cc25a"><path d="M40 74 l3 -10 l3 10Z"/><path d="M46 74 l3 -8 l3 8Z"/></g>
  <circle cx="68" cy="66" r="8" fill="#6f9a3c"/>
  <g fill="#2e5d34"><path d="M96 76 L104 40 L112 76Z"/><path d="M118 76 L128 30 L138 76Z"/></g>
  <path d="M146 76 C140 66 146 60 150 52 C152 60 160 64 156 76Z" fill="#f08a24"/><path d="M148 76 C146 70 150 66 151 62 C153 68 156 70 154 76Z" fill="#f9d548"/>`,
"sims/field_bio_review/": `
  <rect x="28" y="16" width="86" height="60" rx="6" fill="#fff" stroke="#6b3fa0" stroke-width="2.5" transform="rotate(-6 71 46)"/>
  <rect x="44" y="14" width="86" height="60" rx="6" fill="#fff" stroke="#6b3fa0" stroke-width="2.5"/>
  <path d="M64 58 C64 36 84 24 108 26 C104 48 88 60 64 58Z" fill="#5aa64a"/><path d="M66 56 C80 46 92 38 104 30" stroke="#2f6b3a" stroke-width="1.6" fill="none"/>
  <text x="122" y="68" font-family="sans-serif" font-size="16" font-weight="800" fill="#6b3fa0" text-anchor="end">?</text>`,
"sims/environmental-laws/": `
  <path d="M80 12 V76 M58 80 H102" stroke="#5a4636" stroke-width="3" stroke-linecap="round"/>
  <path d="M40 24 H120" stroke="#5a4636" stroke-width="3"/>
  <path d="M40 24 L28 52 H52Z M120 24 L108 52 H132Z" fill="none" stroke="#5a4636" stroke-width="1.6"/>
  <path d="M26 52 q14 10 28 0Z" fill="#c9a15a"/><path d="M106 52 q14 10 28 0Z" fill="#c9a15a"/>
  <path d="M40 50 l-6 -10 h12Z" fill="#2e5d34"/><ellipse cx="120" cy="47" rx="7" ry="4" fill="#6b8a4a"/>`,
"sims/tragedy-commons/": `
  <rect x="0" y="40" width="160" height="50" fill="#9cc25a"/><path d="M0 40 q40 -10 80 0 t80 0 V40Z" fill="#b6d47a"/>
  <rect x="96" y="40" width="64" height="50" fill="#c9b27c"/>
  <g fill="#fff" stroke="#3b3b3b" stroke-width="1.5"><rect x="22" y="56" width="22" height="12" rx="5"/><rect x="66" y="64" width="22" height="12" rx="5"/><rect x="104" y="52" width="22" height="12" rx="5"/><rect x="128" y="70" width="22" height="12" rx="5"/></g>
  <g fill="#3b3b3b"><circle cx="45" cy="58" r="4"/><circle cx="89" cy="66" r="4"/><circle cx="127" cy="54" r="4"/><circle cx="151" cy="72" r="4"/></g>
  <circle cx="130" cy="18" r="10" fill="#f4b62a"/>`,
"sims/waste-pathways/": `
  <rect x="10" y="12" width="8" height="22" rx="2" fill="#2a78d6"/><rect x="10" y="40" width="8" height="14" rx="2" fill="#eb6834"/><rect x="10" y="60" width="8" height="18" rx="2" fill="#1baf7a"/>
  <path d="M18 12 C60 12 90 20 132 20 L132 42 C90 42 60 34 18 34Z" fill="#2a78d6" opacity=".45"/>
  <path d="M18 40 C60 40 90 48 132 48 L132 56 C90 56 60 54 18 54Z" fill="#eb6834" opacity=".45"/>
  <path d="M18 60 C60 60 90 64 132 64 L132 82 C90 82 60 78 18 78Z" fill="#1baf7a" opacity=".45"/>
  <rect x="132" y="20" width="8" height="22" rx="2" fill="#52514e"/><rect x="132" y="48" width="8" height="8" rx="2" fill="#52514e"/><rect x="132" y="64" width="8" height="18" rx="2" fill="#52514e"/>`,
"sims/molecules-light/": `
  <rect x="0" y="0" width="160" height="90" fill="#13243b"/>
  <rect x="0" y="70" width="160" height="20" fill="#ff5a4a" opacity=".16"/>
  <rect x="45" y="78" width="70" height="3" fill="#ff5a4a"/>
  <path d="M80 72 q-5 -4 0 -8 t0 -8 t0 -8" stroke="#ff5a4a" stroke-width="2.5" fill="none"/>
  <circle cx="80" cy="28" r="22" fill="#ff5a4a" opacity=".18"/>
  <path d="M62 31 L80 23 L98 31" stroke="#9aa3ad" stroke-width="3" fill="none"/>
  <circle cx="62" cy="32" r="8" fill="#d9412b"/><circle cx="80" cy="23" r="9" fill="#4b525c"/><circle cx="98" cy="32" r="8" fill="#d9412b"/>
  <path d="M108 20 q6 -2 6 -8 t6 -6" stroke="#ff5a4a" stroke-width="2.5" fill="none"/>
  <g fill="#c9d3df" font-family="system-ui,Arial" font-size="7" font-weight="700"><text x="122" y="52">?</text><text x="132" y="52">✓</text><text x="142" y="52">?</text><text x="122" y="62">✓</text><text x="132" y="62">?</text><text x="142" y="62">✓</text></g>`,
"sims/chapman-cycle/": `
  <rect x="0" y="0" width="160" height="90" fill="#13254a"/><rect x="0" y="0" width="160" height="14" fill="#f4c95a" opacity=".35"/>
  <rect x="0" y="78" width="160" height="12" fill="#4f7a3a"/>
  <path d="M30 14 q-4 4 0 8 t0 8 t0 8" stroke="#c4a3ff" stroke-width="2.5" fill="none"/>
  <circle cx="74" cy="46" r="16" fill="#5aa0ff" opacity=".35"/>
  <g fill="#d9412b"><circle cx="74" cy="40" r="6"/><circle cx="65" cy="50" r="6"/><circle cx="83" cy="50" r="6"/><circle cx="118" cy="34" r="6"/><circle cx="129" cy="34" r="6"/><circle cx="122" cy="62" r="6"/></g>
  <circle cx="122" cy="62" r="10" fill="none" stroke="#ffeeb0" stroke-width="1.5"/>`,
"sims/greenhouse-effect/": `
  <rect x="0" y="0" width="160" height="90" fill="#071226"/>
  <circle cx="-10" cy="45" r="40" fill="#ffcf3f"/>
  <circle cx="110" cy="45" r="34" fill="#78b4ff" opacity=".25"/><circle cx="110" cy="45" r="28" fill="#3f7fc4"/>
  <ellipse cx="102" cy="38" rx="10" ry="7" fill="#4f8f45"/><ellipse cx="118" cy="54" rx="8" ry="10" fill="#4f8f45"/>
  <path d="M40 30 q4 -5 8 0 t8 0 t8 0" stroke="#ffd23f" stroke-width="2.4" fill="none"/>
  <path d="M138 22 q5 -5 8 2 t8 2" stroke="#ff5a4a" stroke-width="2.4" fill="none"/><path d="M140 62 q4 5 9 1 t8 4" stroke="#ff5a4a" stroke-width="2.4" fill="none"/>`,
"sims/global-circulation/": `
  <rect x="0" y="0" width="160" height="90" fill="#0b1426"/>
  <circle cx="58" cy="45" r="38" fill="#86b46a"/>
  <rect x="20" y="28" width="76" height="9" fill="#e3c07a"/><rect x="20" y="53" width="76" height="9" fill="#e3c07a"/><rect x="20" y="40" width="76" height="10" fill="#5f9e4f"/>
  <path d="M58 7 A38 38 0 0 1 58 83" stroke="#9fc4ff" stroke-width="13" fill="none" opacity=".35"/>
  <g fill="none" stroke="#fff" stroke-width="1.6"><ellipse cx="94" cy="39" rx="5" ry="6"/><ellipse cx="94" cy="51" rx="5" ry="6"/><ellipse cx="85" cy="20" rx="6" ry="5"/><ellipse cx="85" cy="70" rx="6" ry="5"/></g>
  <circle cx="58" cy="45" r="38" fill="none" stroke="rgba(255,255,255,.4)"/>
  <path d="M112 28 q10 14 28 18" stroke="#ffd166" stroke-width="2.5" fill="none"/><path d="M136 41 l5 5 l-7 1z" fill="#ffd166"/>
  <path d="M112 62 q10 -14 28 -18" stroke="#ffd166" stroke-width="2.5" fill="none" opacity=".6"/>`,
"sims/valley-inversion/": `
  <rect x="0" y="0" width="160" height="90" fill="#9fb3c6"/>
  <rect x="0" y="44" width="160" height="10" fill="#f0962a" opacity=".45"/>
  <g fill="#5f5246" opacity=".7"><circle cx="50" cy="58" r="4"/><circle cx="62" cy="56" r="5"/><circle cx="74" cy="60" r="4"/><circle cx="86" cy="57" r="5"/><circle cx="98" cy="60" r="4"/><circle cx="68" cy="66" r="3.5"/><circle cx="90" cy="67" r="3.5"/></g>
  <path d="M0 90 L0 74 C10 70 18 40 26 40 C34 40 38 72 46 76 L110 76 C130 70 145 40 160 14 L160 90Z" fill="#7d8f55"/>
  <g fill="#4a5260"><rect x="80" y="68" width="5" height="8"/><rect x="87" y="64" width="5" height="12"/><rect x="94" y="70" width="5" height="6"/></g>`,
"sims/jar-test/": `
  <rect x="0" y="0" width="160" height="90" fill="#1f2a37"/>
  <rect x="6" y="6" width="148" height="9" fill="#4a5767"/>
  <rect x="6" y="78" width="148" height="6" fill="#f0ecdc"/>
  <g stroke="#dfe8f2" stroke-width="1.5"><rect x="12" y="26" width="38" height="52" fill="#9e7034" fill-opacity=".8"/><rect x="61" y="26" width="38" height="52" fill="#cde4f2" fill-opacity=".3"/><rect x="110" y="26" width="38" height="52" fill="#9e7034" fill-opacity=".45"/></g>
  <g stroke="#b7c0cb" stroke-width="2"><line x1="31" y1="15" x2="31" y2="62"/><line x1="80" y1="15" x2="80" y2="62"/><line x1="129" y1="15" x2="129" y2="62"/></g>
  <g fill="#c9d1db"><rect x="23" y="60" width="16" height="8"/><rect x="72" y="60" width="16" height="8"/><rect x="121" y="60" width="16" height="8"/></g>
  <g fill="#ece4ce"><circle cx="70" cy="40" r="3"/><circle cx="91" cy="46" r="3.5"/><circle cx="68" cy="54" r="2.6"/><circle cx="92" cy="33" r="2.8"/><circle cx="120" cy="48" r="1.6"/><circle cx="138" cy="40" r="1.6"/></g>
  <rect x="62" y="73" width="36" height="4" fill="#d6c6a0"/>`,
"sims/phylogenies/": `
  <rect x="0" y="0" width="160" height="90" fill="#f3f7f4"/>
  <g stroke="#2f5d47" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M18 45 H30 M30 22 V68 M30 22 H70 M30 68 H52 M52 54 V80 M52 54 H96 M52 80 H96 M70 12 V32 M70 12 H120 M70 32 H120"/>
  </g>
  <g fill="#2f5d47"><circle cx="30" cy="45" r="4"/><circle cx="52" cy="68" r="4"/><circle cx="70" cy="22" r="4"/></g>
  <g fill="#e07a2e"><circle cx="124" cy="12" r="4"/><circle cx="124" cy="32" r="4"/></g>
  <g fill="#3a7bd5"><circle cx="100" cy="54" r="4"/><circle cx="100" cy="80" r="4"/></g>
  <g fill="#7c8a95"><rect x="132" y="9" width="20" height="6" rx="2"/><rect x="132" y="29" width="16" height="6" rx="2"/><rect x="108" y="51" width="22" height="6" rx="2"/><rect x="108" y="77" width="18" height="6" rx="2"/></g>`,
"sims/soil-composition/": `
  <rect x="20" y="10" width="34" height="76" fill="#d9bf94" stroke="#3b2f20" stroke-width="1.5"/>
  <rect x="20" y="10" width="34" height="19" fill="#eef3f7"/><rect x="20" y="29" width="34" height="19" fill="#4a9fe0"/><rect x="20" y="48" width="34" height="4" fill="#3b2a1a"/>
  <g fill="#c9a979" stroke="#8a6a4a"><circle cx="86" cy="30" r="12"/><circle cx="114" cy="26" r="10"/><circle cx="100" cy="52" r="13"/><circle cx="132" cy="50" r="11"/><circle cx="80" cy="64" r="9"/><circle cx="124" cy="74" r="10"/></g>
  <path d="M96 30 Q100 40 108 34 M112 40 Q118 46 122 40" stroke="#4a9fe0" stroke-width="4" fill="none" stroke-linecap="round"/>`,
"sims/soil-formation/": `
  <rect x="0" y="0" width="160" height="20" fill="#dcecf7"/>
  <g stroke="#6b9a3a" stroke-width="2"><path d="M20 20 l-2 -8 M24 20 l2 -9 M130 20 l-2 -8 M134 20 l2 -9"/></g>
  <rect x="50" y="20" width="60" height="14" fill="#3a2a1c"/><rect x="50" y="34" width="60" height="22" fill="#9c5a2e"/><rect x="50" y="56" width="60" height="18" fill="#c8b9a4"/><rect x="50" y="74" width="60" height="16" fill="#9b9188"/>
  <g font-family="sans-serif" font-size="10" font-weight="bold" fill="#3b2f20"><text x="40" y="31">A</text><text x="38" y="49">Bt</text><text x="40" y="69">C</text><text x="40" y="86">R</text></g>
  <path d="M80 26 v8 M76 30 l4 4 4 -4" stroke="#7a3f17" stroke-width="2" fill="none"/>`,
"sims/soil-orders/": `
  <g stroke="#3b2f20" stroke-width="1">
  <rect x="14" y="10" width="22" height="20" fill="#1f1812"/><rect x="14" y="30" width="22" height="50" fill="#6b4f34"/>
  <rect x="46" y="10" width="22" height="10" fill="#3e3a36"/><rect x="46" y="20" width="22" height="22" fill="#ddd8cf"/><rect x="46" y="42" width="22" height="16" fill="#9a4f1e"/><rect x="46" y="58" width="22" height="22" fill="#cdbf9e"/>
  <rect x="78" y="10" width="22" height="12" fill="#5e4a36"/><rect x="78" y="22" width="22" height="58" fill="#a5381c"/>
  <rect x="110" y="10" width="22" height="70" fill="#2a1d13"/></g>
  <text x="80" y="88" font-size="9" text-anchor="middle" fill="#3b2f20" font-family="sans-serif">Mollisol · Spodosol · Ultisol · Histosol</text>`,
"sims/soil-texture/": `
  <path d="M20 80 L80 8 L140 80 Z" fill="#e8c890" stroke="#3b2f20" stroke-width="2"/>
  <path d="M44 51 L116 51 M32 66 L128 66 M62 30 L98 30" stroke="#8a6a4a" stroke-width="1" opacity=".6"/>
  <path d="M80 8 L58 51 L104 51 Z" fill="#b3967e" opacity=".85"/>
  <circle cx="76" cy="60" r="5" fill="#111" stroke="#fff" stroke-width="2"/>
  <text x="80" y="44" font-size="9" text-anchor="middle" fill="#3b2f20" font-family="sans-serif" font-weight="bold">clay</text>`,
"sims/decomposition-cn/": `
  <rect x="0" y="22" width="160" height="68" fill="#5a4130"/>
  <g fill="#e6cf86"><rect x="16" y="30" width="22" height="5" transform="rotate(-15 27 32)"/><rect x="54" y="40" width="26" height="5" transform="rotate(20 67 42)"/><rect x="100" y="32" width="22" height="5"/></g>
  <g fill="#f3efe6"><ellipse cx="40" cy="58" rx="4" ry="2.5"/><ellipse cx="72" cy="66" rx="4" ry="2.5"/><ellipse cx="120" cy="60" rx="4" ry="2.5"/><ellipse cx="96" cy="74" rx="4" ry="2.5"/></g>
  <g fill="#5ab4f0"><circle cx="28" cy="76" r="4"/><circle cx="140" cy="76" r="4"/></g>
  <g fill="none" stroke="#9aa7b2" stroke-width="1.5"><circle cx="60" cy="12" r="5"/><circle cx="100" cy="8" r="4"/></g>
  <text x="140" y="16" font-size="11" text-anchor="middle" fill="#3b2f20" font-family="sans-serif" font-weight="bold">C:N</text>`,
"sims/salt-serpentine/": `
  <rect x="0" y="40" width="160" height="50" fill="#a08566"/>
  <g fill="#fff"><rect x="8" y="37" width="14" height="4"/><rect x="34" y="37" width="10" height="4"/><rect x="56" y="37" width="16" height="4"/><rect x="88" y="37" width="12" height="4"/></g>
  <g fill="#5c4230"><ellipse cx="30" cy="60" rx="18" ry="9"/><ellipse cx="74" cy="72" rx="18" ry="9"/></g>
  <g fill="#7c3aed"><circle cx="110" cy="56" r="5"/><circle cx="130" cy="70" r="5"/></g><g fill="#15803d"><circle cx="118" cy="78" r="5"/></g>
  <path d="M138 40 V14" stroke="#4f7a2e" stroke-width="3"/><ellipse cx="130" cy="20" rx="8" ry="3" fill="#a89a4a"/><ellipse cx="146" cy="28" rx="8" ry="3" fill="#a89a4a"/>`,
"sims/tillage-decades/": `
  <rect x="0" y="40" width="160" height="50" fill="#4a3523"/>
  <g fill="#e3c97a"><rect x="6" y="37" width="16" height="3"/><rect x="30" y="38" width="20" height="3"/><rect x="62" y="37" width="14" height="3"/><rect x="96" y="38" width="18" height="3"/><rect x="128" y="37" width="20" height="3"/></g>
  <g stroke="#4f8a2f" stroke-width="3"><path d="M30 40 V12 M80 40 V10 M130 40 V14"/></g>
  <g fill="#2a1d12"><circle cx="20" cy="54" r="4"/><circle cx="48" cy="62" r="5"/><circle cx="90" cy="56" r="4"/><circle cx="118" cy="66" r="5"/><circle cx="146" cy="54" r="3"/></g>
  <path d="M60 72 c6 -6 12 6 18 0" stroke="#c2667a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
"sims/soil-survey/": `
  <g stroke="#fff" stroke-width="1">
  <rect x="10" y="10" width="28" height="70" fill="#d8d2bf"/><rect x="38" y="10" width="36" height="70" fill="#c9b48c"/><rect x="74" y="10" width="36" height="70" fill="#b9c27a"/><rect x="110" y="10" width="40" height="70" fill="#9a8f73"/></g>
  <path d="M74 44 Q92 36 110 46" stroke="#4a8fd2" stroke-width="6" fill="none"/>
  <g fill="#111"><circle cx="24" cy="30" r="6"/><circle cx="56" cy="60" r="6"/><circle cx="96" cy="24" r="6"/><circle cx="130" cy="64" r="6"/></g>
  <g fill="#e2c27f"><circle cx="96" cy="24" r="4"/></g><g fill="#c98f5a"><circle cx="56" cy="60" r="4"/></g><g fill="#e9e3d3"><circle cx="24" cy="30" r="4"/></g><g fill="#7a6a5e"><circle cx="130" cy="64" r="4"/></g>`,
"sims/erosion-rusle/": `
  <path d="M0 22 L120 80 L160 80 L160 90 L0 90 Z" fill="#7a5a3e"/>
  <g stroke="#2f1f12" stroke-width="2.5" fill="none"><path d="M20 34 l20 10 l18 8"/><path d="M50 46 l22 11 l18 9"/></g>
  <g stroke="#2563eb" stroke-width="1.5" opacity=".7"><path d="M30 4 l-2 8 M60 10 l-2 8 M92 4 l-2 8 M124 12 l-2 8"/></g>
  <ellipse cx="138" cy="80" rx="22" ry="6" fill="#b08a5e"/>
  <text x="104" y="40" font-size="12" fill="#3b2f20" font-family="sans-serif" font-weight="bold">A=RKLSCP</text>`,
"sims/soil-carbon/": `
  <rect x="56" y="22" width="48" height="60" fill="#eef2f5" stroke="#3b2f20" stroke-width="2"/>
  <rect x="56" y="48" width="48" height="34" fill="#3b2a1a"/>
  <path d="M8 12 H72 V22" stroke="#3f8f3f" stroke-width="7" fill="none"/>
  <path d="M104 74 H128 V10" stroke="#8a96a3" stroke-width="7" fill="none"/>
  <text x="140" y="16" font-size="10" fill="#3b2f20" font-family="sans-serif" font-weight="bold">CO₂</text>
  <text x="80" y="68" font-size="11" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="bold">C</text>`
};
