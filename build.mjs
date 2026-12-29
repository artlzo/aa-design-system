// One source for every token. Run: node build.mjs
// Writes tokens.css (CSS custom properties), tokens.json (for Paper or any design tool)
// and aa-controls.css (tokens + components in one paste-in file).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// Colors carry a light and a dark value. Everything else is one value.
export const tokens = {
  // Default palette: Neutral. Colors carry a light and a dark value. Everything else is one value.
  color: {
    'surface-primary':          ['#f8f8f8', '#0b0b0b'],   // page (a light gray, so white panels and paper stand out)
    'surface-raised':     ['#ffffff', '#141414'],   // panels, raised controls
    'surface-secondary':        ['#f1f1f1', '#1f1f1f'],   // tracks, quiet controls
    'surface-secondary-hover':['#e9e9e9', '#262626'],
    'surface-secondary-press':['#e0e0e0', '#2e2e2e'],
    'surface-tertiary':['#dcdcdc', '#363636'],   // selected step in the Fill direction
    'border-primary':        ['#e4e4e4', '#262626'],   // hairlines, borders
    'border-strong':['#cfcfcf', '#3a3a3a'],
    'border-subtle':['#eeeeee', '#1c1c1c'],   // light dividers inside a panel
    'content-primary':         ['#1a1a1a', '#ededed'],   // text, icons, "on" state
    'content-secondary':     ['#6b6b6b', '#a1a1a1'],   // labels, secondary text
    'content-tertiary':     ['#a3a3a3', '#5f5f5f'],   // placeholder, disabled
    'content-inverse':['#ffffff', '#111111'],  // text on ink fills
  },
  // Palettes, after Ritmo's Theme setting. Neutral is the color block above.
  // Set data-aa-palette on any element; light and dark still come from the color scheme.
  palette: {
    warm: {
      'surface-primary': ['#f5f2ec', '#131210'], 'surface-raised': ['#fffdfa', '#1c1a18'], 'surface-secondary': ['#f2eee7', '#24221f'],
      'surface-secondary-hover': ['#ebe6dd', '#2b2825'], 'surface-secondary-press': ['#e3ddd2', '#33302c'], 'surface-tertiary': ['#ddd6c9', '#3b3833'],
      'border-primary': ['#e8e2d8', '#2b2825'], 'border-strong': ['#d6cfc2', '#403c36'], 'border-subtle': ['#efe9e0', '#24211e'],
      'content-primary': ['#33302b', '#faf7f2'], 'content-secondary': ['#6f685e', '#a8a196'], 'content-tertiary': ['#a8a092', '#5e5850'], 'content-inverse': ['#fffdfa', '#131210'],
    },
    slate: {
      'surface-primary': ['#f3f6f9', '#0a1020'], 'surface-raised': ['#ffffff', '#0f172a'], 'surface-secondary': ['#eff3f7', '#172033'],
      'surface-secondary-hover': ['#e7edf3', '#1c2740'], 'surface-secondary-press': ['#dfe6ee', '#22304a'], 'surface-tertiary': ['#d5dee8', '#2a3a57'],
      'border-primary': ['#e2e8f0', '#1e293b'], 'border-strong': ['#cbd5e1', '#334155'], 'border-subtle': ['#edf1f5', '#172033'],
      'content-primary': ['#1e293b', '#f8fafc'], 'content-secondary': ['#56657a', '#94a3b8'], 'content-tertiary': ['#94a3b8', '#475569'], 'content-inverse': ['#ffffff', '#0f172a'],
    },
    contrast: {
      'surface-primary': ['#f2f2f2', '#000000'], 'surface-raised': ['#ffffff', '#000000'], 'surface-secondary': ['#ededed', '#141414'],
      'surface-secondary-hover': ['#e3e3e3', '#1c1c1c'], 'surface-secondary-press': ['#d6d6d6', '#262626'], 'surface-tertiary': ['#cccccc', '#303030'],
      'border-primary': ['#bdbdbd', '#4a4a4a'], 'border-strong': ['#8a8a8a', '#9a9a9a'], 'border-subtle': ['#d6d6d6', '#2a2a2a'],
      'content-primary': ['#000000', '#ffffff'], 'content-secondary': ['#444444', '#c4c4c4'], 'content-tertiary': ['#8a8a8a', '#9a9a9a'], 'content-inverse': ['#ffffff', '#000000'],
    },
  },
  // Mono is the default accent: it follows the palette's ink. The rest are tuned per theme (Ritmo's picks for blue, green,
  // orange, purple and magenta). content-on-accent, content-accent on surface-accent-soft and the accent on surface-raised pass 4.5:1
  // (yellow and light orange as a fill only; yellow takes dark text). Generated and checked by a contrast script.
  accent: {
    red:     { accent: ['#DC2626', '#EF4444'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#FCE9E9', '#441F1F'], 'content-accent': ['#CF2424', '#F26464'] },
    orange:  { accent: ['#C2410C', '#F06A1D'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#F9ECE7', '#442716'], 'content-accent': ['#B63D0B', '#F1732B'] },
    yellow:  { accent: ['#CA8A04', '#EAB308'], 'content-on-accent': ['#0B0B0B', '#0B0B0B'], 'surface-accent-soft': ['#FAF3E6', '#433711'], 'content-accent': ['#956604', '#EAB308'] },
    green:   { accent: ['#15803D', '#22A04B'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#E8F2EC', '#173320'], 'content-accent': ['#147839', '#3BAB60'] },
    cyan:    { accent: ['#0E7490', '#06B6D4'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#E7F1F4', '#11383E'], 'content-accent': ['#0E7490', '#06B6D4'] },
    blue:    { accent: ['#2563EB', '#3B82F6'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#E9EFFD', '#1D2C46'], 'content-accent': ['#235DDD', '#5C97F7'] },
    purple:  { accent: ['#7C3AED', '#8B5CF6'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#F2EBFD', '#2E2446'], 'content-accent': ['#7C3AED', '#A580F7'] },
    magenta: { accent: ['#DB2777', '#EC4899'], 'content-on-accent': ['#FFFFFF', '#0B0B0B'], 'surface-accent-soft': ['#FBE9F1', '#441F31'], 'content-accent': ['#C22369', '#EE5DA5'] },
  },
  space:  { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '24px', 6: '32px', 7: '48px' },
  radius: { sm: '6px', md: '8px', lg: '12px', full: '999px' },
  height: { sm: '28px', md: '32px', lg: '36px' },   // control heights; density picks one
  icon:   { sm: '14px', md: '16px', lg: '18px', stroke: '1.75' },   // stroke: icon line thickness, in 24-grid units
  font: {
    family: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "ui-monospace, 'SF Mono', Menlo, monospace",
    'size-sm': '12px', 'size-md': '13px', 'size-lg': '14px',
    'weight-regular': '400', 'weight-medium': '500',
  },
  motion: { press: '60ms', fast: '120ms', base: '180ms', slide: '220ms', ease: 'cubic-bezier(.2,0,0,1)' },
  press: { scale: '.97', 'scale-sm': '.92', depth: '3px' },
  // Focus ring: width and gap. The color is the accent; set --aa-focus-color to override it.
  focus: { width: '2px', offset: '2px' },
  // Shadows: one value each, with light-dark() on the colours (light-dark() can't wrap a whole shadow).
  // Shadows: one light, straight above, so y offsets only. A tight contact layer plus a soft ambient one.
  // Low opacity in light, deeper in dark where a shadow has less to show against.
  shadow: {
    ledge:   '0 var(--aa-press-depth) 0 light-dark(rgb(0 0 0 / .1), rgb(0 0 0 / .5))',   // drum pads at rest
    raise:   '0 1px 2px light-dark(rgb(0 0 0 / .06), rgb(0 0 0 / .45)), 0 0 0 .5px light-dark(rgb(0 0 0 / .06), rgb(255 255 255 / .06))',
    tile:    '0 1px 2px light-dark(rgb(0 0 0 / .14), rgb(0 0 0 / .5)), 0 0 0 .5px light-dark(rgb(0 0 0 / .06), rgb(255 255 255 / .06))',   // the pick in a segmented control
    knob:    '0 1px 3px light-dark(rgb(0 0 0 / .2), rgb(0 0 0 / .55)), 0 0 0 .5px light-dark(rgb(0 0 0 / .06), rgb(0 0 0 / .3))',
    float:   '0 1px 2px light-dark(rgb(0 0 0 / .05), rgb(0 0 0 / .35)), 0 8px 20px -8px light-dark(rgb(0 0 0 / .16), rgb(0 0 0 / .55))',
    overlay: '0 1px 2px light-dark(rgb(0 0 0 / .05), rgb(0 0 0 / .35)), 0 14px 36px -12px light-dark(rgb(0 0 0 / .22), rgb(0 0 0 / .65))',
  },

  // Colours that mean the same thing in every palette.
  status: {
    danger:  ['#c0392b', '#e5675a'],
    success: ['#2f8f5b', '#4fb37e'],
    warning: ['#c98a12', '#e0a93a'],
    info:    ['#2563c9', '#6f9ee8'],
    // Status pairs: a soft surface, text that passes 4.5:1 on it, and an edge. For alerts and inline messages.
    'surface-danger-soft':  ['#fdecea', '#2a1311'], 'content-danger':  ['#a3271b', '#f3a097'], 'border-danger':  ['#f3c3bd', '#5a231e'],
    'surface-success-soft': ['#e8f5ee', '#0f2419'], 'content-success': ['#1f6e44', '#86d3aa'], 'border-success': ['#bfe3cf', '#1f4a33'],
    'surface-warning-soft': ['#fdf3dc', '#2a2008'], 'content-warning': ['#8a5a00', '#ecc56d'], 'border-warning': ['#f0d99a', '#5a4512'],
    'surface-info-soft':    ['#e9f0fc', '#111d33'], 'content-info':    ['#1d4fa3', '#9dbcf0'], 'border-info':    ['#c4d6f5', '#24395f'],
    knob:    ['#ffffff', '#f2f2f2'],               // slider and switch thumbs
    scrim:   ['rgb(0 0 0 / .32)', 'rgb(0 0 0 / .56)'],  // behind dialogs and sheets
  },
  // Density: one named size for a whole panel or page. Set data-aa-density on any element.
  // Old names still work: default = regular, comfortable = roomy.
  density: {
    compact: { h: 'var(--aa-h-sm)', text: 'var(--aa-font-size-sm)', r: 'var(--aa-radius-sm)', icon: 'var(--aa-icon-sm)', pad: '8px',  gap: '2px' },
    regular: { h: 'var(--aa-h-md)', text: 'var(--aa-font-size-md)', r: 'var(--aa-radius-md)', icon: 'var(--aa-icon-md)', pad: '10px', gap: 'var(--aa-space-1)' },
    roomy:   { h: 'var(--aa-h-lg)', text: 'var(--aa-font-size-md)', r: 'var(--aa-radius-md)', icon: 'var(--aa-icon-md)', pad: '12px', gap: 'var(--aa-space-1)' },
  },
  // Touch: on a finger-driven screen (pointer: coarse) these replace the sizes above, so every density has a real
  // touch target: compact 36, regular 44, roomy 48. 44px is Apple's minimum; compact is for dense editor panels only.
  touch: {
    height: { sm: '36px', md: '44px', lg: '48px' },
    icon:   { sm: '18px', md: '20px', lg: '22px' },
    font:   { 'size-sm': '13px', 'size-md': '16px', 'size-lg': '17px' },
    radius: { sm: '8px', md: '10px', lg: '14px' },
    density: { compact: { text: '14px', pad: '10px' }, regular: { pad: '14px' }, roomy: { pad: '16px' } },
  },
};

const ld = ([l, d]) => `light-dark(${l}, ${d})`;
const lines = [];
const push = (k, v) => lines.push(`  --aa-${k}: ${Array.isArray(v) ? ld(v) : v};`);

for (const [k, v] of Object.entries(tokens.color)) push(k, v);
for (const [k, v] of Object.entries(tokens.space)) push(`space-${k}`, v);
for (const [k, v] of Object.entries(tokens.radius)) push(`radius-${k}`, v);
for (const [k, v] of Object.entries(tokens.height)) push(`h-${k}`, v);
for (const [k, v] of Object.entries(tokens.icon)) push(`icon-${k}`, v);
for (const [k, v] of Object.entries(tokens.font)) push(`font-${k}`, v);
for (const [k, v] of Object.entries(tokens.motion)) push(`motion-${k}`, v);
for (const [k, v] of Object.entries(tokens.press)) push(`press-${k}`, v);
for (const [k, v] of Object.entries(tokens.focus)) push(`focus-${k}`, v);
for (const [k, v] of Object.entries(tokens.shadow)) push(`shadow-${k}`, v);
for (const [k, v] of Object.entries(tokens.status)) push(k, v);

const densAlias = { regular: 'default', roomy: 'comfortable' };
const densitySel = n => `${n === 'regular' ? ':root, ' : ''}[data-aa-density="${n}"]${densAlias[n] ? `, [data-aa-density="${densAlias[n]}"]` : ''}`;
const densityBlocks = Object.entries(tokens.density).map(([n, set]) => `${densitySel(n)} {\n${Object.entries(set).map(([k, v]) => `  --aa-${k}: ${v};`).join('\n')}\n}`).join('\n');
const { density: touchDensity, ...touchSizes } = tokens.touch;
const touchPrefix = { height: 'h' };
const touchBlock = `@media (pointer: coarse) {
  :root { ${Object.entries(touchSizes).flatMap(([g, set]) => Object.entries(set).map(([k, v]) => `--aa-${touchPrefix[g] || g}-${k}: ${v};`)).join(' ')} }
${Object.entries(touchDensity).map(([n, set]) => `  ${densitySel(n)} { ${Object.entries(set).map(([k, v]) => `--aa-${k}: ${v};`).join(' ')} }`).join('\n')}
}`;
const block = (sel, set) => `${sel} {\n${Object.entries(set).map(([k, v]) => `  --aa-${k}: ${ld(v)};`).join('\n')}\n}`;
const paletteBlocks = Object.entries(tokens.palette).map(([n, set]) => block(`[data-aa-palette="${n}"]`, set)).join('\n');
// Neutral (the default) can be set by name to reset a palette inside another one.
const neutral = block('[data-aa-palette="neutral"]', tokens.color);
// Mono is re-declared wherever a palette is set, so it picks up that palette's ink.
const mono = `:root, [data-aa-accent="mono"], [data-aa-accent="none"], [data-aa-palette]:not([data-aa-accent]) {
  --aa-accent: var(--aa-content-primary);
  --aa-content-on-accent: var(--aa-content-inverse);
  --aa-content-accent: var(--aa-content-primary);
  --aa-surface-accent-soft: color-mix(in srgb, var(--aa-content-primary) 9%, var(--aa-surface-raised));
}`;
const alias = { purple: 'violet', magenta: 'pink' };   // names from v0.12 still work
// Old names from v0.16 and before still work. Declared wherever a palette is, so they follow it.
const legacy = `:root, [data-aa-palette], [data-aa-theme] {\n  --aa-fill-hover: var(--aa-surface-secondary-hover);\n  --aa-fill-press: var(--aa-surface-secondary-press);\n  --aa-fill-raise: var(--aa-surface-tertiary);\n  --aa-line-strong: var(--aa-border-strong);\n  --aa-ink-inverse: var(--aa-content-inverse);\n  --aa-ink-2: var(--aa-content-secondary);\n  --aa-ink-3: var(--aa-content-tertiary);\n  --aa-accent-ink: var(--aa-content-on-accent);\n  --aa-accent-soft: var(--aa-surface-accent-soft);\n  --aa-bg: var(--aa-surface-primary);\n  --aa-surface: var(--aa-surface-raised);\n  --aa-fill: var(--aa-surface-secondary);\n  --aa-line: var(--aa-border-primary);\n  --aa-ink: var(--aa-content-primary);\n}`;
const accentBlocks = mono + '\n' + Object.entries(tokens.accent).map(([n, set]) => block(`[data-aa-accent="${n}"]${alias[n] ? `, [data-aa-accent="${alias[n]}"]` : ''}`, set)).join('\n');

// Forced themes get plain values, so data-aa-theme works even where light-dark() doesn't follow color-scheme.
// System (no data-aa-theme) keeps light-dark(). Each block sets the hex for one theme directly.
const pick = (v, i) => Array.isArray(v) ? v[i] : String(v).replace(/light-dark\((rgb\([^)]*\)|#[0-9a-fA-F]+),\s*(rgb\([^)]*\)|#[0-9a-fA-F]+)\)/g, (_, l, d) => i ? d : l);
const flatBlock = (sel, set, i) => `${sel} {\n${Object.entries(set).map(([k, v]) => `  --aa-${k}: ${pick(v, i)};`).join('\n')}\n}`;
const THEMES = [['light', 0], ['dark', 1]];
// An element that sets both theme and palette (or accent) wins over an inherited theme:
// those rules come last and carry a doubled attribute for extra weight.
const desc = (t, attr) => `[data-aa-theme="${t}"] ${attr}, ${attr} [data-aa-theme="${t}"]`;
const same = (t, attr) => `[data-aa-theme="${t}"][data-aa-theme]${attr}`;
const shadowSet = Object.fromEntries(Object.entries(tokens.shadow).map(([k, v]) => [`shadow-${k}`, v]));
const pals = [['neutral', tokens.color], ...Object.entries(tokens.palette)];
const accs = Object.entries(tokens.accent).map(([n, set]) => [[n, alias[n]].filter(Boolean), set]);
const sel = (f, t, attrs) => attrs.map(a => f(t, a)).join(', ');
const themeBlocks = [
  ...THEMES.map(([t, i]) => flatBlock(`[data-aa-theme="${t}"]`, { ...tokens.color, ...tokens.status, ...shadowSet }, i)),
  ...THEMES.flatMap(([t, i]) => pals.map(([n, set]) => flatBlock(sel(desc, t, [`[data-aa-palette="${n}"]`]), set, i))),
  ...THEMES.flatMap(([t, i]) => pals.map(([n, set]) => flatBlock(sel(same, t, [`[data-aa-palette="${n}"]`]), set, i))),
].join('\n');
const themeMono = `[data-aa-theme]:not([data-aa-accent]) {
  --aa-accent: var(--aa-content-primary);
  --aa-content-on-accent: var(--aa-content-inverse);
  --aa-content-accent: var(--aa-content-primary);
  --aa-surface-accent-soft: color-mix(in srgb, var(--aa-content-primary) 9%, var(--aa-surface-raised));
}`;
const themeAccents = [
  ...THEMES.flatMap(([t, i]) => accs.map(([ns, set]) => flatBlock(sel(desc, t, ns.map(a => `[data-aa-accent="${a}"]`)), set, i))),
  ...THEMES.flatMap(([t, i]) => accs.map(([ns, set]) => flatBlock(sel(same, t, ns.map(a => `[data-aa-accent="${a}"]`)), set, i))),
].join('\n');

const css = `/* aa-controls tokens. Generated by build.mjs: edit the tokens there, not here. */
:root {
  color-scheme: light dark;
${lines.join('\n')}
}
${densityBlocks}
${touchBlock}
${neutral}
${paletteBlocks}
${accentBlocks}
${themeBlocks}
${themeMono}
${themeAccents}
${legacy}
[data-aa-theme="light"] { color-scheme: light; }
[data-aa-theme="dark"]  { color-scheme: dark; }
`;
writeFileSync(join(here, 'tokens.css'), css);

// Flat JSON for design tools: one entry per variable, light and dark split.
const flat = {};
const add = (k, v) => {
  if (Array.isArray(v)) { flat[`${k}/light`] = v[0]; flat[`${k}/dark`] = v[1]; }
  else flat[k] = v;
};
for (const [k, v] of Object.entries(tokens.color)) add(`color/${k}`, v);
for (const [n, set] of Object.entries(tokens.palette)) for (const [k, v] of Object.entries(set)) add(`palette-${n}/${k}`, v);
for (const [n, set] of Object.entries(tokens.accent)) for (const [k, v] of Object.entries(set)) add(`accent-${n}/${k}`, v);
for (const [k, v] of Object.entries(tokens.status)) add(`status/${k}`, v);
for (const [n, set] of Object.entries(tokens.density)) for (const [k, v] of Object.entries(set)) add(`density-${n}/${k}`, v);
for (const [g, set] of Object.entries(touchSizes)) for (const [k, v] of Object.entries(set)) add(`touch/${g}/${k}`, v);
for (const [n, set] of Object.entries(touchDensity)) for (const [k, v] of Object.entries(set)) add(`touch/density-${n}/${k}`, v);
for (const g of ['space', 'radius', 'height', 'icon', 'font', 'motion', 'press', 'focus', 'shadow'])
  for (const [k, v] of Object.entries(tokens[g])) add(`${g}/${k}`, v);
writeFileSync(join(here, 'tokens.json'), JSON.stringify(flat, null, 2) + '\n');

const components = readFileSync(join(here, 'components.css'), 'utf8');
writeFileSync(join(here, 'aa-controls.css'), css + '\n' + components.trimEnd() + '\n/* end aa-controls */\n');

// Guardrails. aa-check.mjs is one self-contained file, so a plain HTML project can use it without installing anything.
// Its lists of tokens and classes come from the CSS above, so they can't drift from the kit.
const read = f => readFileSync(join(here, f), 'utf8');
const kitCss = [css, components, read('extras.css'), read('music.css')].join('\n'), kitJs = read('aa.js') + read('react/index.jsx');
const uniq = (text, re) => [...new Set([...text.matchAll(re)].map(m => m[1]))].sort();
const old = Object.fromEntries([...legacy.matchAll(/--aa-([\w-]+): var\(--aa-([\w-]+)\)/g)].map(m => [m[1], m[2]]));
const nums = (set, skip = []) => Object.fromEntries(Object.entries(set).filter(([k]) => !skip.includes(k)).map(([k, v]) => [k, parseFloat(v)]));
const kit = {
  tokens: uniq(kitCss, /(?:^|[\s;{])--aa-([\w-]+)\s*:/g).concat(uniq(kitCss, /var\(--aa-([\w-]+)/g)).filter((x, i, a) => a.indexOf(x) === i && !(x in old)),
  old,
  classes: uniq(kitCss + kitJs + [...kitJs.matchAll(/(?:className|class)=(?:"[^"]*"|\{[^}]*\})/g)].map(m => m[0].replace(/(["'\s])aa-/g, '$1.aa-')).join(' '), /\.aa-([a-z][\w-]*\w)/g),
  colors: [...Object.entries(tokens.color), ...Object.entries(tokens.status)].filter(([, v]) => v[0][0] === '#').map(([k, v]) => [k, v[0]]),
  fontSizes: nums(Object.fromEntries(Object.entries(tokens.font).filter(([k]) => k.startsWith('size-')))),
  space: nums(tokens.space), radius: nums(tokens.radius, ['full']), motion: nums(tokens.motion, ['ease', 'press']),
  button: { variant: ['primary', 'outline', 'secondary', 'ghost', 'link', 'destructive'], size: ['sm', 'md', 'lg'], shape: ['round'] },
};
const { rules, groups } = await import('./guardrails/rules.mjs');
const inline = `// Generated by build.mjs from guardrails/. Edit there, not here.\nconst rules = ${JSON.stringify(rules)};\nconst kit = ${JSON.stringify(kit)};`;
writeFileSync(join(here, 'aa-check.mjs'), read('guardrails/check.mjs').replace(/\/\*BUILD:imports\*\/[\s\S]*?\/\*BUILD:end\*\//, () => inline));
// The docs page shows the same rules, in the browser.
writeFileSync(join(here, 'guardrails/rules.js'), `// Generated by build.mjs from rules.mjs.\nwindow.AA_GUARDRAILS = ${JSON.stringify({ groups, rules }, null, 1)};\n`);
console.log('wrote tokens.css, tokens.json, aa-controls.css, aa-check.mjs, guardrails/rules.js');
