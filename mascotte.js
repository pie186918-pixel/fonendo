// Flik, la mascotte di Fonendo. flik(umore) restituisce un SVG: 'ciao', 'felice', 'triste', 'osso'.
(function () {
  let n = 0;
  window.flik = function (umore = 'ciao', cls = '') {
    const k = 'fk' + (++n), triste = umore === 'triste', felice = umore === 'felice' || umore === 'ciao';
    // orecchie: punte piegate (da tristi scendono di lato)
    const pl = triste ? 'M72 24 C60 26 50 40 46 58 C50 64 56 64 60 60 C66 50 72 42 80 34 Z' : 'M72 24 C62 22 50 30 44 44 C46 52 52 54 58 52 C66 46 74 40 80 34 Z';
    const pr = triste ? 'M128 24 C140 26 150 40 154 58 C150 64 144 64 140 60 C134 50 128 42 120 34 Z' : 'M128 24 C138 22 150 30 156 44 C154 52 148 54 142 52 C134 46 126 40 120 34 Z';
    const il = triste ? 'M70 30 C62 34 54 44 52 56 C58 52 64 44 74 34 Z' : 'M70 29 C62 30 54 36 50 44 C58 43 66 38 74 33 Z';
    const ir = triste ? 'M130 30 C138 34 146 44 148 56 C142 52 136 44 126 34 Z' : 'M130 29 C138 30 146 36 150 44 C142 43 134 38 126 33 Z';
    const rb = triste ? 14 : -14, py = triste ? 2.5 : 1;
    const bocca = triste
      ? '<path d="M100 124 v3 M92 132 Q100 126 108 132" fill="none" stroke="#0c0a0e" stroke-width="2" stroke-linecap="round"/>'
      : umore === 'osso'
        ? '<path d="M100 124 v3 M100 127 Q95 131 90 129 M100 127 Q105 131 110 129" fill="none" stroke="#0c0a0e" stroke-width="2" stroke-linecap="round"/><g transform="rotate(-6 100 132)"><rect x="76" y="128" width="48" height="8" rx="4" fill="#f1dcb4"/><circle cx="76" cy="128" r="5.5" fill="#f1dcb4"/><circle cx="76" cy="136" r="5.5" fill="#f1dcb4"/><circle cx="124" cy="128" r="5.5" fill="#f1dcb4"/><circle cx="124" cy="136" r="5.5" fill="#f1dcb4"/><path d="M80 134 h40" stroke="#d9bd8c" stroke-width="1.5"/></g>'
        : `<path d="M100 124 v3 M100 127 Q95 132 90 129 M100 127 Q105 132 110 129" fill="none" stroke="#0c0a0e" stroke-width="2" stroke-linecap="round"/><path d="M96 130 Q100 ${umore === 'felice' ? 143 : 138} 104 130 Q100 131.5 96 130 Z" fill="#ef7f8f"/>`;
    return `<svg class="flik ${felice ? 'wag' : ''} ${cls}" viewBox="0 0 200 200" role="img" aria-label="Flik, la mascotte di Fonendo">
<defs><radialGradient id="${k}h" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3a3542"/><stop offset="1" stop-color="#1d1a22"/></radialGradient>
<radialGradient id="${k}g" cx=".5" cy=".8" r=".6"><stop offset="0" stop-color="#8d8893"/><stop offset="1" stop-color="#8d8893" stop-opacity="0"/></radialGradient>
<radialGradient id="${k}i" cx=".4" cy=".35" r=".65"><stop offset="0" stop-color="#d98a34"/><stop offset="1" stop-color="#7a3d12"/></radialGradient></defs>
<circle cx="100" cy="100" r="96" fill="#ffe7c7"/>
<path class="coda" d="${triste ? 'M132 174 C146 178 156 182 166 180' : 'M132 170 C154 164 162 146 158 128'}" fill="none" stroke="#1d1a22" stroke-width="8" stroke-linecap="round"/>
<path d="M78 124 C70 140 62 158 64 176 C66 190 134 190 136 176 C138 158 130 140 122 124 Z" fill="#1d1a22"/>
<ellipse cx="100" cy="150" rx="13" ry="12" fill="#2a2630"/>
<rect x="80" y="164" width="15" height="26" rx="7.5" fill="#1d1a22"/><rect x="105" y="164" width="15" height="26" rx="7.5" fill="#1d1a22"/>
<path d="M80 178 h15 v4.5 a7.5 7.5 0 0 1 -15 0 Z" fill="#c07a3c"/><path d="M105 178 h15 v4.5 a7.5 7.5 0 0 1 -15 0 Z" fill="#c07a3c"/>
<path d="M74 128 Q100 160 126 128" fill="none" stroke="#0d64c4" stroke-width="4.5" stroke-linecap="round"/>
<path d="M100 144 V150" stroke="#0d64c4" stroke-width="4.5" stroke-linecap="round"/>
<circle cx="100" cy="156" r="6.5" fill="#dfe5ee" stroke="#8b96a8" stroke-width="2.2"/><circle cx="100" cy="156" r="2.8" fill="#b7c0ce"/>
<path d="M64 70 C58 50 62 32 72 24 C82 28 90 42 92 56 Z" fill="#1d1a22"/><path d="M136 70 C142 50 138 32 128 24 C118 28 110 42 108 56 Z" fill="#1d1a22"/>
<path d="M58 76 C56 46 144 46 142 76 C144 96 134 108 126 116 C122 128 112 138 100 138 C88 138 78 128 74 116 C66 108 56 96 58 76 Z" fill="url(#${k}h)"/>
<ellipse cx="100" cy="122" rx="20" ry="15" fill="url(#${k}g)"/>
<path d="${pl}" fill="#2b2731"/><path d="${pr}" fill="#2b2731"/>
<path d="${il}" fill="#9a5c2a" opacity=".55"/><path d="${ir}" fill="#9a5c2a" opacity=".55"/>
<ellipse cx="82" cy="68" rx="5.5" ry="3.5" fill="#c9843f" transform="rotate(${rb} 82 68)"/><ellipse cx="118" cy="68" rx="5.5" ry="3.5" fill="#c9843f" transform="rotate(${-rb} 118 68)"/>
<ellipse cx="79" cy="98" rx="7" ry="5" fill="#a96a33" opacity=".45"/><ellipse cx="121" cy="98" rx="7" ry="5" fill="#a96a33" opacity=".45"/>
${umore === 'felice' ? '<path d="M75 86 Q83 76 91 86 M109 86 Q117 76 125 86" fill="none" stroke="#d98a34" stroke-width="4" stroke-linecap="round"/>' : `<circle cx="83" cy="84" r="9.5" fill="url(#${k}i)"/><circle cx="117" cy="84" r="9.5" fill="url(#${k}i)"/>
<circle cx="83.5" cy="${84 + py}" r="5.2" fill="#120c0a"/><circle cx="117.5" cy="${84 + py}" r="5.2" fill="#120c0a"/>
<circle cx="80" cy="81" r="3" fill="#fff"/><circle cx="114" cy="81" r="3" fill="#fff"/>
<circle cx="86.5" cy="88" r="1.2" fill="#fff" opacity=".8"/><circle cx="120.5" cy="88" r="1.2" fill="#fff" opacity=".8"/>
`}<path d="M89 114 Q100 107 111 114 Q111 122 100 124 Q89 122 89 114 Z" fill="#0c0a0e"/><ellipse cx="96" cy="113" rx="3.5" ry="1.6" fill="#fff" opacity=".35"/>
${bocca}
</svg>`;
  };
})();
