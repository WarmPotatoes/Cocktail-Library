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
};

function guideArt(id, cls = "gart") {
  const a = GUIDE_ART[id];
  if (!a) return "";
  return `<svg class="${cls}" viewBox="-14 -8 228 156" aria-hidden="true" focusable="false"><g class="gart__blobs">${a.blobs}</g><g class="gart__ink" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${a.ink}</g></svg>`;
}
