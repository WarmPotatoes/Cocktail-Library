/* Little ink drawings for the Techniques cards and headers.
   Loose black line, a few flat colour blobs sitting off-register behind the objects.
   Each entry is an SVG body for a 200x140 box; the line colour follows the page ink. */

const GA = {
  jar: (x, y, w, h, level) => `<path d="M${x} ${y} h${w} v${h - 7} q0 7 -7 7 h${-(w - 14)} q-7 0 -7 -7 Z"/><path d="M${x - 2} ${y} h${w + 4}"/>
    <path d="M${x} ${y + level} q${w / 4} -4 ${w / 2} 0 t${w / 2} 0" stroke-width="1.6"/>`,
  flake: (x, y, r) => [0, 60, 120].map((a) => {
    const dx = Math.cos((a * Math.PI) / 180) * r, dy = Math.sin((a * Math.PI) / 180) * r;
    const tx = dx * 0.55, ty = dy * 0.55, nx = -dy * 0.28, ny = dx * 0.28;
    return `<path d="M${x - dx} ${y - dy} L${x + dx} ${y + dy} M${x + tx - nx} ${y + ty - ny} L${x + dx * 0.78 + 0} ${y + dy * 0.78} L${x + tx + nx} ${y + ty + ny} M${x - tx - nx} ${y - ty - ny} L${x - dx * 0.78} ${y - dy * 0.78} L${x - tx + nx} ${y - ty + ny}" stroke-width="1.7"/>`;
  }).join(""),
  drop: (x, y, s = 1) => `<path d="M${x} ${y} q${5 * s} ${8 * s} 0 ${12 * s} q${-5 * s} ${-4 * s} 0 ${-12 * s}Z" stroke-width="1.8"/>`,
  citrusHalf: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r - 5}" stroke-width="1.4"/>` +
    [0, 45, 90, 135].map((a) => {
      const dx = Math.cos((a * Math.PI) / 180) * (r - 5), dy = Math.sin((a * Math.PI) / 180) * (r - 5);
      return `<path d="M${x - dx} ${y - dy} L${x + dx} ${y + dy}" stroke-width="1.3"/>`;
    }).join(""),
  bottle: (x, y, w, h) => `<path d="M${x + w * 0.35} ${y} h${w * 0.3} v${h * 0.2} q${w * 0.35} ${h * 0.08} ${w * 0.35} ${h * 0.3} V${y + h - 6} q0 6 -6 6 H${x + 6} q-6 0 -6 -6 V${y + h * 0.5} q0 -${h * 0.22} ${w * 0.35} -${h * 0.3} Z"/>`,
  sparkle: (x, y, s = 5) => `<path d="M${x} ${y - s} V${y + s} M${x - s} ${y} H${x + s}" stroke-width="1.7"/>`,
};

const GUIDE_ART = {
  "milk-clarification": {
    blobs: `<ellipse cx="124" cy="86" rx="36" ry="32" fill="#f6e7b0"/><ellipse cx="52" cy="46" rx="22" ry="20" fill="#9fd4ee"/>`,
    ink: `<g transform="translate(26 14) rotate(32)"><path d="M0 14 L14 2 L28 14 V54 H0 Z M0 14 H28 M14 2 V14"/><path d="M6 30 h16 M6 38 h10" stroke-width="1.6"/></g>
      <path d="M78 52 q16 -4 24 16" /><path d="M82 60 q10 -2 16 10" stroke-width="1.5"/>
      ${GA.drop(90, 40, 0.7)}
      <path d="M100 56 h46 v52 q0 8 -8 8 h-30 q-8 0 -8 -8 Z"/><path d="M97 56 h52"/>
      <path d="M146 68 q22 0 22 20 q0 18 -22 18"/>
      <path d="M100 76 q12 -5 23 0 t23 0" stroke-width="1.6"/>
      <circle cx="112" cy="94" r="4.5"/><circle cx="127" cy="102" r="3.4"/><circle cx="135" cy="88" r="4"/><circle cx="118" cy="108" r="2.6"/>
      <path d="M40 122 q10 -6 20 0 M150 124 q8 -4 16 0" stroke-width="1.6"/>`,
  },
  "agar-clarification": {
    blobs: `<ellipse cx="60" cy="88" rx="34" ry="30" fill="#f4a259"/><ellipse cx="152" cy="92" rx="26" ry="22" fill="#a9d98a"/>`,
    ink: `<ellipse cx="58" cy="72" rx="30" ry="8"/><path d="M28 72 V102 q0 8 8 8 h44 q8 0 8 -8 V72"/><path d="M88 80 h30 q6 0 6 5 t-6 5 h-30" />
      <path d="M62 14 L52 50 M52 50 q-12 16 2 30 M52 50 q12 16 -2 30 M52 50 q-1 14 2 30"/>
      <path d="M40 60 q4 -4 8 0 M70 62 q4 -4 8 0" stroke-width="1.5"/>
      <path d="M134 90 L152 82 L172 90 L172 112 L152 120 L134 112 Z M134 90 L152 98 L172 90 M152 98 V120"/>
      <path d="M140 74 q-4 -6 2 -10 M160 72 q4 -6 -1 -12 M172 78 q6 -3 9 -9" stroke-width="1.6"/>
      ${GA.sparkle(120, 50, 4)}${GA.sparkle(30, 30, 3.5)}`,
  },
  "gelatin-freeze-filtration": {
    blobs: `<ellipse cx="88" cy="58" rx="40" ry="26" fill="#9fd4ee"/><ellipse cx="96" cy="112" rx="26" ry="18" fill="#f6d04d"/>`,
    ink: `<path d="M48 50 H128 Q128 92 88 92 Q48 92 48 50 Z"/><path d="M128 56 H158 q6 0 6 5 t-6 5 H124"/>
      <path d="M56 64 q32 8 64 0 M62 76 q26 6 52 0" stroke-width="1.3"/>
      <path d="M68 48 L82 36 L106 40 L112 54 L90 60 Z M82 36 L84 50 L112 54 M84 50 L68 48" stroke-width="1.8"/>
      ${GA.drop(88, 94, 0.75)}${GA.drop(95, 104, 0.6)}
      ${GA.jar(70, 108, 50, 26, 10)}
      ${GA.flake(160, 28, 14)}${GA.sparkle(30, 34, 4)}${GA.flake(32, 100, 7)}`,
  },
  "enzyme-clarification": {
    blobs: `<ellipse cx="100" cy="76" rx="32" ry="46" fill="#efdcb3"/><circle cx="44" cy="96" r="26" fill="#f4a259"/>`,
    ink: `<path d="M78 36 H122 V112 Q122 120 114 120 H86 Q78 120 78 112 Z"/><path d="M74 28 h52 v8 h-52 Z"/>
      <path d="M78 56 q11 -5 22 0 t22 0" stroke-width="1.6"/>
      <path d="M82 98 q9 -4 18 0 t20 0" stroke-width="1.4"/>
      <circle cx="88" cy="106" r="1.2"/><circle cx="98" cy="110" r="1.2"/><circle cx="108" cy="105" r="1.2"/><circle cx="116" cy="111" r="1.2"/><circle cx="92" cy="114" r="1.2"/><circle cx="104" cy="113" r="1.2"/>
      ${GA.citrusHalf(44, 94, 22)}
      <path d="M150 28 L176 66 M146 24 q-6 -4 -2 -9 q5 -4 9 1 M176 66 l-2 8 l8 -4" />
      ${GA.drop(172, 84, 0.7)}
      ${GA.sparkle(138, 78, 4)}${GA.sparkle(60, 40, 4)}${GA.sparkle(150, 110, 3)}`,
  },
  "fat-washing": {
    blobs: `<ellipse cx="132" cy="84" rx="32" ry="34" fill="#f6d04d"/><ellipse cx="86" cy="40" rx="24" ry="14" fill="#f07a8a"/><ellipse cx="42" cy="86" rx="16" ry="30" fill="#9fd4ee"/>`,
    ink: `<path d="M40 38 V24 H52 V38 Q64 44 64 58 V112 Q64 120 56 120 H34 Q26 120 26 112 V58 Q26 44 40 38 Z"/><path d="M26 74 h38 v22 h-38" stroke-width="1.6"/>
      <path d="M72 24 q10 -8 20 0 t20 0 q8 0 8 8 t-8 8 q-10 6 -20 0 t-20 0 q-6 -4 0 -8 Z"/><path d="M80 28 q8 4 16 0 M96 34 q8 4 16 0" stroke-width="1.4"/>
      <path d="M104 52 H162 V112 Q162 120 154 120 H112 Q104 120 104 112 Z"/><path d="M100 52 h66 M98 44 h70" />
      <ellipse cx="133" cy="74" rx="22" ry="5.5" fill="var(--surface-2, #f7f8fa)"/><path d="M114 70 l-6 -4 M152 70 l6 -3" stroke-width="1.5"/>
      <path d="M110 92 q10 -4 20 0 t20 0" stroke-width="1.4"/>
      ${GA.flake(176, 22, 8)}${GA.sparkle(88, 70, 3.5)}`,
  },
  "super-juice": {
    blobs: `<ellipse cx="52" cy="94" rx="30" ry="28" fill="#a9d98a"/><ellipse cx="136" cy="80" rx="28" ry="32" fill="#cfe3a3"/><ellipse cx="164" cy="34" rx="16" ry="12" fill="#f6d04d"/>`,
    ink: `${GA.citrusHalf(50, 92, 24)}
      <path d="M24 40 q-10 -14 10 -16 q22 -2 26 14 q4 14 -14 14 q-14 0 -10 -12" stroke-width="2"/>
      ${GA.jar(112, 52, 48, 60, 24)}<path d="M108 44 h56 v8 h-56 Z"/>
      <circle cx="126" cy="96" r="2.2"/><circle cx="140" cy="100" r="2.2"/><circle cx="150" cy="92" r="2.2"/>
      <path d="M154 26 h22 v6 q0 6 -11 6 q-11 0 -11 -6 Z M176 29 h10" stroke-width="2"/><path d="M155 24 q11 -8 22 0" stroke-width="1.6"/>
      ${GA.sparkle(24, 124, 3.5)}${GA.sparkle(184, 70, 3.5)}`,
  },
  "pseudo-juice": {
    blobs: `<ellipse cx="54" cy="84" rx="32" ry="26" fill="#f6d04d"/><ellipse cx="136" cy="88" rx="26" ry="34" fill="#9fd4ee"/>`,
    ink: `<path d="M20 84 q6 -22 34 -24 q32 2 36 24 q-4 24 -36 26 q-28 -2 -34 -26 Z M18 84 h-5 M92 84 h5"/>
      <path d="M40 70 q8 -6 18 -2 M44 100 q12 6 24 -2" stroke-width="1.5"/><path d="M54 60 q2 -8 12 -10 q-2 8 -12 10" stroke-width="1.7"/>
      <path d="M112 38 V108 Q112 116 120 116 H152 Q160 116 160 108 V38"/><path d="M108 38 h56"/>
      <path d="M112 62 q24 -5 48 0" stroke-width="1.6"/><path d="M112 54 h8 M112 70 h8 M112 86 h8 M112 102 h8" stroke-width="1.5"/>
      <path d="M156 18 q-10 8 -22 14" /><path d="M156 18 q6 0 8 5 q-4 6 -10 3" stroke-width="1.8"/>
      <circle cx="140" cy="26" r="1.4"/><circle cx="146" cy="31" r="1.4"/><circle cx="137" cy="33" r="1.4"/><circle cx="143" cy="38" r="1.4"/>
      ${GA.sparkle(176, 74, 4)}${GA.sparkle(30, 28, 3.5)}`,
  },
  /* ---- Prep ---- */
  "simple-syrup": {
    blobs: `<ellipse cx="62" cy="88" rx="34" ry="30" fill="#f6e08a"/><ellipse cx="156" cy="100" rx="24" ry="22" fill="#9fd4ee"/>`,
    ink: `<ellipse cx="60" cy="76" rx="30" ry="8"/><path d="M30 76 V104 q0 8 8 8 h44 q8 0 8 -8 V76"/><path d="M90 84 h30 q6 0 6 5 t-6 5 h-30"/>
      <path d="M48 56 q-6 -8 0 -14 t0 -14 M64 54 q-6 -8 0 -14 t0 -14 M78 56 q-6 -8 0 -14 t0 -14" stroke-width="1.6"/>
      ${GA.bottle(140, 60, 32, 58)}
      <path d="M150 104 L162 98 L170 108 L158 114 Z M158 98 L158 114" stroke-width="1.6"/>
      ${GA.sparkle(124, 40, 4)}${GA.sparkle(26, 126, 3.5)}`,
  },
  "demerara-syrup": {
    blobs: `<ellipse cx="62" cy="96" rx="40" ry="26" fill="#d9b27a"/><ellipse cx="152" cy="86" rx="22" ry="32" fill="#f4a259"/>`,
    ink: `<path d="M22 112 q40 -62 80 0 Z"/><circle cx="50" cy="96" r="1.4"/><circle cx="62" cy="86" r="1.4"/><circle cx="72" cy="100" r="1.4"/><circle cx="44" cy="106" r="1.4"/><circle cx="82" cy="106" r="1.4"/><circle cx="60" cy="104" r="1.4"/>
      <path d="M96 52 q16 -2 22 12 q-8 6 -22 -12 M96 52 l-30 -20" stroke-width="2"/>
      ${GA.bottle(136, 54, 32, 64)}<path d="M136 90 h32" stroke-width="1.5"/>
      ${GA.sparkle(110, 100, 3.5)}${GA.sparkle(182, 40, 4)}`,
  },
  "honey-syrup": {
    blobs: `<ellipse cx="62" cy="84" rx="30" ry="36" fill="#f6d04d"/><ellipse cx="150" cy="44" rx="18" ry="14" fill="#f4a259"/>`,
    ink: `<path d="M40 22 h44 M62 22 V104"/><path d="M44 104 q-6 -26 4 -34 q14 -6 28 0 q10 8 4 34 Z" stroke-width="1.8"/><path d="M48 80 h28 M46 90 h32 M46 100 h32" stroke-width="1.4"/>
      <path d="M62 104 q0 10 -4 16" stroke-width="1.6"/>${GA.drop(58, 122, 0.4)}
      <path d="M108 70 h46 v44 q0 8 -8 8 h-30 q-8 0 -8 -8 Z"/><path d="M104 70 h54 M104 62 h54 v8"/>
      <path d="M122 88 l7 -4 l7 4 v8 l-7 4 l-7 -4 Z" stroke-width="1.6"/>
      <ellipse cx="150" cy="44" rx="10" ry="7"/><path d="M146 38 v12 M152 38 v12" stroke-width="1.5"/><path d="M142 36 q-4 -12 6 -12 M154 36 q6 -10 -2 -12 M160 44 h8" stroke-width="1.6"/>
      <path d="M156 24 q8 -2 8 6" stroke-dasharray="1 4" stroke-width="1.5"/>`,
  },
  "ginger-syrup": {
    blobs: `<ellipse cx="58" cy="82" rx="38" ry="28" fill="#f2d98a"/><ellipse cx="152" cy="92" rx="22" ry="28" fill="#a9d98a"/>`,
    ink: `<path d="M20 90 q-4 -16 10 -20 q6 -14 20 -8 q8 -14 22 -4 q16 -2 16 14 q10 6 4 18 q-6 12 -22 8 q-12 8 -26 0 q-18 4 -24 -8 Z"/>
      <path d="M36 78 q6 -3 12 0 M62 70 q6 3 12 0 M44 96 q6 3 12 0 M70 90 q6 3 10 0" stroke-width="1.4"/>
      <path d="M96 44 L118 22 q6 -6 10 0 q4 6 -2 10 L104 52 Z" stroke-width="1.8"/>
      ${GA.bottle(138, 56, 34, 62)}<path d="M138 92 h34" stroke-width="1.5"/>
      ${GA.sparkle(112, 100, 3.5)}${GA.sparkle(184, 36, 4)}`,
  },
  "cinnamon-syrup": {
    blobs: `<ellipse cx="62" cy="84" rx="38" ry="32" fill="#c98a56"/><ellipse cx="152" cy="70" rx="22" ry="36" fill="#f2d98a"/>`,
    ink: `<g transform="rotate(-35 62 84)">${[66, 80, 94].map((y) => `<rect x="14" y="${y - 7}" width="96" height="13" rx="6.5"/><path d="M104 ${y - 3} q5 3 0 7 q-4 -2 -1 -4" stroke-width="1.4"/><path d="M26 ${y} h60" stroke-width="1.2"/>`).join("")}</g>
      <path d="M40 84 q22 12 44 -6" stroke-width="2.2"/>
      ${GA.bottle(138, 38, 34, 76)}<path d="M138 86 h34" stroke-width="1.5"/>
      ${GA.sparkle(122, 120, 4)}${GA.sparkle(26, 40, 3.5)}`,
  },
  "grenadine": {
    blobs: `<circle cx="56" cy="80" r="34" fill="#e8546a"/><ellipse cx="150" cy="86" rx="22" ry="34" fill="#f6b0b8"/>`,
    ink: `<circle cx="56" cy="82" r="30"/><path d="M44 52 l6 -10 l6 6 l6 -6 l6 10 q-6 4 -18 0 Z" stroke-width="1.8"/>
      <path d="M56 82 m-30 0 q30 -12 60 0" stroke-width="1.3"/>
      <circle cx="42" cy="86" r="4.5"/><circle cx="56" cy="94" r="4.5"/><circle cx="70" cy="86" r="4.5"/><circle cx="48" cy="104" r="4"/><circle cx="64" cy="104" r="4"/>
      ${GA.bottle(136, 40, 34, 78)}<path d="M136 84 h34 v22 h-34" stroke-width="1.6"/>
      ${GA.drop(110, 42, 0.7)}${GA.sparkle(26, 30, 3.5)}${GA.sparkle(184, 36, 4)}`,
  },
  "orgeat": {
    blobs: `<ellipse cx="56" cy="88" rx="36" ry="28" fill="#ece3cf"/><circle cx="154" cy="40" r="20" fill="#f6b0b8"/><ellipse cx="150" cy="102" rx="22" ry="26" fill="#a9d98a"/>`,
    ink: `<path d="M24 86 q8 -26 22 -22 q8 14 -4 34 q-14 4 -18 -12 Z M26 82 q8 6 14 12" stroke-width="1.7"/>
      <path d="M58 70 q10 -24 26 -16 q4 16 -12 30 q-16 2 -14 -14 Z M62 68 q10 4 14 12" stroke-width="1.7"/>
      <path d="M40 112 q10 -24 26 -16 q4 16 -12 28 q-16 0 -14 -12 Z M44 110 q10 2 14 10" stroke-width="1.7"/>
      <circle cx="154" cy="40" r="5"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="154" cy="25" rx="5.5" ry="9" transform="rotate(${a} 154 40)" stroke-width="1.6"/>`).join("")}
      ${GA.bottle(134, 74, 32, 48)}<path d="M134 100 h32" stroke-width="1.5"/>
      ${GA.sparkle(100, 112, 3.5)}${GA.sparkle(184, 80, 3.5)}`,
  },
  "lime-cordial": {
    blobs: `<circle cx="52" cy="88" r="30" fill="#a9d98a"/><ellipse cx="150" cy="84" rx="22" ry="34" fill="#cfe3a3"/><ellipse cx="86" cy="36" rx="16" ry="11" fill="#f6d04d"/>`,
    ink: `${GA.citrusHalf(50, 90, 26)}
      <ellipse cx="94" cy="44" rx="18" ry="13"/><path d="M76 44 h-5 M112 44 h5" stroke-width="1.6"/><path d="M88 36 q6 -3 10 0" stroke-width="1.4"/>
      ${GA.bottle(134, 40, 34, 78)}<path d="M134 84 h34 v22 h-34" stroke-width="1.6"/>
      <path d="M118 22 q-10 4 -8 14 q8 4 12 -4" stroke-width="1.8"/>
      ${GA.drop(100, 80, 0.7)}${GA.sparkle(24, 40, 3.5)}${GA.sparkle(184, 36, 4)}`,
  },
  "oleo-saccharum": {
    blobs: `<ellipse cx="88" cy="94" rx="46" ry="26" fill="#f6d04d"/><ellipse cx="164" cy="64" rx="16" ry="24" fill="#f4a259"/>`,
    ink: `<path d="M34 78 H142 q0 40 -54 40 q-54 0 -54 -40 Z"/><path d="M30 78 h116"/>
      <path d="M50 92 q10 -8 20 0 t20 0 M66 104 q10 -6 20 0 t16 -2" stroke-width="1.5"/>
      <circle cx="58" cy="86" r="1.3"/><circle cx="104" cy="88" r="1.3"/><circle cx="122" cy="96" r="1.3"/><circle cx="76" cy="98" r="1.3"/>
      <path d="M44 66 q14 -20 32 -8 q10 12 -4 18" stroke-width="1.8"/><path d="M96 68 q18 -22 34 -6" stroke-width="1.8"/>
      <path d="M164 20 V92 M158 20 h12 q2 -6 -6 -6 t-6 6 M158 92 q6 8 12 0" stroke-width="1.9"/>
      ${GA.sparkle(30, 40, 3.5)}${GA.sparkle(120, 40, 4)}`,
  },
};

function guideArt(id, cls = "gart") {
  const a = GUIDE_ART[id];
  if (!a) return "";
  return `<svg class="${cls}" viewBox="-14 -8 228 156" aria-hidden="true" focusable="false"><g class="gart__blobs">${a.blobs}</g><g class="gart__ink" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${a.ink}</g></svg>`;
}
