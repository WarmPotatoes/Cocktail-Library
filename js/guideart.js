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
  hex: (x, y, r) => `<path d="M${x} ${y - r} l${r * 0.866} ${r / 2} v${r} l${-r * 0.866} ${r / 2} l${-r * 0.866} ${-r / 2} v${-r} Z"/>`,
  sparkle: (x, y, s = 5) => `<path d="M${x} ${y - s} V${y + s} M${x - s} ${y} H${x + s}" stroke-width="1.7"/>`,
};

const GUIDE_ART = {
  "milk-clarification": {
    blobs: `<circle cx="58" cy="82" r="34" fill="#f6e7b0"/><ellipse cx="148" cy="96" rx="26" ry="24" fill="#9fd4ee"/>`,
    ink: `${GA.bottle(34, 28, 48, 92)}<path d="M40 24 h36 v6 h-36 Z"/><path d="M34 78 q24 -6 48 0" stroke-width="1.6"/><path d="M44 96 h28 M44 104 h20" stroke-width="1.4"/>
      <path d="M110 40 H180 L156 82 H134 Z"/><path d="M106 40 h78"/><circle cx="130" cy="54" r="3.4"/><circle cx="148" cy="50" r="2.8"/><circle cx="160" cy="58" r="3.6"/><circle cx="144" cy="66" r="3"/>
      ${GA.drop(145, 86, 0.6)}
      <path d="M128 98 L132 126 H160 L164 98"/><path d="M126 98 h40"/>
      ${GA.sparkle(100, 30, 4)}${GA.sparkle(186, 112, 3.5)}`,
  },
  "agar-clarification": {
    blobs: `<ellipse cx="72" cy="86" rx="46" ry="34" fill="#a9d98a"/><ellipse cx="158" cy="98" rx="22" ry="26" fill="#f6d04d"/>`,
    ink: `<path d="M22 100 h116 q-6 14 -58 14 q-52 0 -58 -14 Z"/><path d="M34 100 q0 -50 46 -50 q46 0 46 50"/>
      <path d="M54 82 q4 -16 18 -22" stroke-width="1.8"/><path d="M24 70 q-5 5 0 10 M136 70 q5 5 0 10" stroke-width="1.5"/>
      <path d="M146 52 l4 62 q0 8 8 8 h4 q8 0 8 -8 l4 -62 Z"/><path d="M144 52 h30"/><path d="M148 74 q12 -4 24 0" stroke-width="1.5"/>
      <circle cx="156" cy="96" r="2"/><circle cx="164" cy="104" r="1.6"/>
      ${GA.sparkle(100, 28, 4)}${GA.sparkle(184, 36, 3.5)}`,
  },
  "gelatin-freeze-filtration": {
    blobs: `<ellipse cx="60" cy="86" rx="40" ry="34" fill="#9fd4ee"/><ellipse cx="148" cy="98" rx="26" ry="24" fill="#f6d04d"/>`,
    ink: `<path d="M28 74 L58 60 L90 70 L90 106 L58 120 L28 108 Z M28 74 L58 86 L90 70 M58 86 V120"/><path d="M38 96 l8 4 M70 100 l6 -3" stroke-width="1.4"/>
      ${GA.flake(60, 30, 13)}
      <path d="M118 66 q32 -12 64 0 l-6 10 h-52 Z"/><path d="M122 76 v36 q0 8 8 8 h40 q8 0 8 -8 V76"/>
      ${GA.drop(150, 82, 0.6)}<path d="M126 100 q12 -4 24 0 t24 0" stroke-width="1.5"/>
      ${GA.sparkle(106, 34, 4)}${GA.sparkle(188, 40, 3.5)}`,
  },
  "enzyme-clarification": {
    blobs: `<ellipse cx="56" cy="82" rx="30" ry="40" fill="#e6d3a0"/><ellipse cx="146" cy="82" rx="30" ry="40" fill="#bfe3f2"/>`,
    ink: `${GA.jar(30, 40, 50, 78, 16)}<path d="M28 32 h54 v8 h-54 Z"/>
      <circle cx="42" cy="66" r="1.6"/><circle cx="58" cy="74" r="1.6"/><circle cx="68" cy="62" r="1.6"/><circle cx="46" cy="88" r="1.6"/><circle cx="62" cy="96" r="1.6"/><circle cx="72" cy="84" r="1.6"/><circle cx="52" cy="108" r="1.6"/><circle cx="40" cy="100" r="1.6"/>
      <path d="M88 76 H108 M102 69 l7 7 l-7 7"/>
      ${GA.jar(120, 40, 50, 78, 16)}<path d="M118 32 h54 v8 h-54 Z"/>
      <path d="M126 106 q9 -4 18 0 t20 0" stroke-width="1.5"/><circle cx="132" cy="112" r="1.5"/><circle cx="146" cy="113" r="1.5"/><circle cx="158" cy="111" r="1.5"/>
      ${GA.sparkle(138, 70, 5)}${GA.sparkle(160, 56, 3.5)}`,
  },
  "fat-washing": {
    blobs: `<ellipse cx="62" cy="52" rx="44" ry="22" fill="#f07a8a"/><ellipse cx="62" cy="100" rx="44" ry="20" fill="#f4a259"/><ellipse cx="154" cy="84" rx="20" ry="40" fill="#f6d04d"/>`,
    ink: `<path d="M18 40 q10 -10 20 0 t20 0 t20 0 t20 0 v14 q-10 10 -20 0 t-20 0 t-20 0 t-20 0 Z"/><path d="M24 47 q8 -6 16 0 t16 0 t16 0 t16 0" stroke-width="1.5"/>
      <path d="M18 80 q10 -10 20 0 t20 0 t20 0 t20 0 v14 q-10 10 -20 0 t-20 0 t-20 0 t-20 0 Z"/><path d="M24 87 q8 -6 16 0 t16 0 t16 0 t16 0" stroke-width="1.5"/>
      ${GA.bottle(130, 24, 48, 96)}<path d="M130 76 h48 v26 h-48" stroke-width="1.6"/><path d="M136 22 h36 v6 h-36 Z"/>
      ${GA.sparkle(100, 112, 3.5)}${GA.sparkle(110, 28, 4)}`,
  },
  "super-juice": {
    blobs: `<ellipse cx="44" cy="76" rx="30" ry="36" fill="#a9d98a"/><ellipse cx="104" cy="92" rx="24" ry="24" fill="#f2f0e6"/><ellipse cx="160" cy="84" rx="20" ry="38" fill="#cfe3a3"/>`,
    ink: `<path d="M24 44 q22 -20 40 -2 q14 16 -6 30 q-20 8 -32 -4 q-10 -14 6 -22 q14 -4 20 8" stroke-width="2"/><path d="M26 92 q22 -14 38 2 q10 16 -10 24 q-20 4 -30 -8" stroke-width="2"/>
      ${GA.jar(84, 62, 42, 52, 14)}<path d="M82 54 h46 v8 h-46 Z"/><path d="M92 112 q12 -22 22 0" stroke-width="1.6"/><circle cx="100" cy="104" r="1.3"/><circle cx="108" cy="108" r="1.3"/>
      ${GA.bottle(142, 36, 36, 84)}<path d="M142 84 h36 v22 h-36" stroke-width="1.6"/>
      ${GA.sparkle(76, 28, 4)}${GA.sparkle(186, 28, 3.5)}`,
  },
  "pseudo-juice": {
    blobs: `<ellipse cx="50" cy="82" rx="32" ry="26" fill="#f6d04d"/><ellipse cx="144" cy="88" rx="26" ry="32" fill="#9fd4ee"/>`,
    ink: `<path d="M18 82 q6 -22 34 -24 q32 2 36 24 q-4 24 -36 26 q-28 -2 -34 -26 Z M16 82 h-5 M90 82 h5"/><path d="M36 68 q8 -6 18 -2 M40 98 q12 6 24 -2" stroke-width="1.5"/><path d="M52 58 q2 -8 12 -10 q-2 8 -12 10" stroke-width="1.7"/>
      <path d="M118 46 h42 l-4 6 v54 q0 8 -8 8 h-18 q-8 0 -8 -8 V52 Z"/><path d="M160 60 q16 0 16 16 q0 16 -16 16"/><path d="M122 70 q18 -4 34 0" stroke-width="1.5"/>
      <circle cx="132" cy="28" r="1.4"/><circle cx="140" cy="22" r="1.4"/><circle cx="146" cy="30" r="1.4"/><circle cx="138" cy="34" r="1.4"/><circle cx="150" cy="22" r="1.4"/>
      ${GA.sparkle(100, 40, 4)}${GA.sparkle(184, 112, 3.5)}`,
  },
  /* ---- Prep ---- */
  "simple-syrup": {
    blobs: `<ellipse cx="62" cy="86" rx="36" ry="36" fill="#f6e08a"/><ellipse cx="152" cy="92" rx="22" ry="30" fill="#9fd4ee"/>`,
    ink: `<path d="M30 52 L38 36 H88 L96 52 V112 Q96 118 90 118 H36 Q30 118 30 112 Z"/><path d="M30 52 H96"/><path d="M38 36 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6" stroke-width="1.6"/>
      <rect x="44" y="64" width="38" height="30" rx="4" stroke-width="1.6"/><path d="M52 82 l8 -4 l8 4 v8 l-8 4 l-8 -4 Z M60 78 v16 M52 82 l8 4 l8 -4" stroke-width="1.4"/>
      ${GA.bottle(130, 40, 40, 78)}<path d="M130 84 h40 v22 h-40" stroke-width="1.6"/>
      ${GA.sparkle(110, 34, 4)}${GA.sparkle(184, 36, 3.5)}`,
  },
  "demerara-syrup": {
    blobs: `<ellipse cx="62" cy="96" rx="40" ry="26" fill="#d9b27a"/><ellipse cx="152" cy="86" rx="22" ry="32" fill="#f4a259"/>`,
    ink: `<path d="M22 112 q40 -62 80 0 Z"/><circle cx="50" cy="96" r="1.4"/><circle cx="62" cy="86" r="1.4"/><circle cx="72" cy="100" r="1.4"/><circle cx="44" cy="106" r="1.4"/><circle cx="82" cy="106" r="1.4"/><circle cx="60" cy="104" r="1.4"/>
      ${GA.bottle(136, 54, 32, 64)}<path d="M136 90 h32" stroke-width="1.5"/>
      ${GA.sparkle(110, 100, 3.5)}${GA.sparkle(182, 40, 4)}`,
  },
  "honey-syrup": {
    blobs: `<ellipse cx="62" cy="76" rx="40" ry="42" fill="#f6d04d"/><ellipse cx="152" cy="88" rx="22" ry="32" fill="#f4a259"/>`,
    ink: `${GA.hex(62, 40, 17)}${GA.hex(44, 70, 17)}${GA.hex(80, 70, 17)}${GA.hex(62, 100, 17)}${GA.hex(26, 100, 17)}${GA.hex(98, 100, 17)}
      <path d="M44 88 q0 10 -3 16 M80 88 q0 8 3 12" stroke-width="1.6"/>${GA.drop(62, 122, 0.45)}
      ${GA.bottle(136, 52, 34, 66)}<path d="M136 88 h34" stroke-width="1.5"/>
      ${GA.sparkle(112, 30, 4)}${GA.sparkle(184, 36, 3.5)}`,
  },
  "ginger-syrup": {
    blobs: `<ellipse cx="60" cy="86" rx="42" ry="30" fill="#f2d98a"/><ellipse cx="152" cy="88" rx="22" ry="32" fill="#a9d98a"/>`,
    ink: `<path d="M18 100 q-6 -14 8 -22 q2 -10 12 -10 l-2 -22 q0 -8 8 -8 q8 0 8 8 l2 22 q10 -2 16 2 l10 -22 q4 -8 11 -4 q7 4 3 11 l-10 22 q6 8 0 18 q-8 14 -26 12 q-12 6 -26 0 q-14 2 -22 -12 Z"/>
      <path d="M32 60 q6 -3 12 0 M46 78 q8 3 16 0 M30 98 q8 4 16 0 M64 94 q8 4 14 0 M84 58 q5 -2 9 1" stroke-width="1.4"/>
      ${GA.bottle(132, 52, 38, 66)}<path d="M132 88 h38" stroke-width="1.5"/>
      ${GA.sparkle(108, 32, 4)}${GA.sparkle(184, 40, 3.5)}`,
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
    blobs: `<circle cx="56" cy="80" r="40" fill="#a9d98a"/><ellipse cx="152" cy="84" rx="22" ry="34" fill="#cfe3a3"/>`,
    ink: `${GA.citrusHalf(56, 82, 34)}
      ${GA.bottle(130, 36, 40, 84)}<path d="M130 82 h40 v24 h-40" stroke-width="1.6"/>
      ${GA.sparkle(106, 30, 4)}${GA.sparkle(186, 28, 3.5)}`,
  },
  "oleo-saccharum": {
    blobs: `<ellipse cx="56" cy="62" rx="36" ry="26" fill="#f4a259"/><ellipse cx="136" cy="100" rx="44" ry="24" fill="#f2efe6"/>`,
    ink: `<path d="M22 56 q8 -26 28 -18 q14 8 4 22 q-10 12 -26 6 q-12 -4 -10 -14 Z" stroke-width="2"/><path d="M30 56 q8 -14 20 -10" stroke-width="1.4"/>
      <path d="M58 40 q14 -14 30 -4 q12 12 -2 22 q-14 6 -22 -2" stroke-width="2"/><path d="M64 40 q12 -6 20 2" stroke-width="1.4"/>
      <path d="M28 82 q22 -8 42 4 q12 10 -4 18 q-22 6 -38 -4 Z" stroke-width="2"/>
      <path d="M92 116 q40 -64 84 0 Z"/><circle cx="130" cy="96" r="1.4"/><circle cx="146" cy="104" r="1.4"/><circle cx="120" cy="108" r="1.4"/><circle cx="158" cy="108" r="1.4"/><circle cx="138" cy="86" r="1.4"/>
      <path d="M112 100 l8 -4 l8 4 v8 l-8 4 l-8 -4 Z M120 96 v16" stroke-width="1.5"/>
      ${GA.sparkle(30, 112, 3.5)}${GA.sparkle(180, 52, 4)}`,
  },
};

function guideArt(id, cls = "gart") {
  const a = GUIDE_ART[id];
  if (!a) return "";
  return `<svg class="${cls}" viewBox="-14 -8 228 156" aria-hidden="true" focusable="false"><g class="gart__blobs">${a.blobs}</g><g class="gart__ink" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${a.ink}</g></svg>`;
}
