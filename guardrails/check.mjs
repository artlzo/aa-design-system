#!/usr/bin/env node
// aa-check: checks HTML, CSS, JS and React files against the design system's guardrails. Needs only Node 18.
//   node aa-check.mjs [files or folders]   check them (default: this folder)
//   node aa-check.mjs --changed            only lines changed since the last commit
//   node aa-check.mjs --hook               run by Claude Code after each edit (reads the edit on stdin)
//   node aa-check.mjs init                 turn that hook on in this project
//   node aa-check.mjs --list               every rule
// Allow one line:  aa-ignore <rule> in a comment on it, or on the line above. Whole file: aa-ignore-file <rule>.
// Whole project:   .aa-guardrails.json with { "off": ["spacing"], "ignore": ["src/art/"] }
import { readFileSync, writeFileSync, existsSync, statSync, readdirSync, mkdirSync, copyFileSync, realpathSync } from 'node:fs';
import { join, resolve, relative, dirname, basename, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
/*BUILD:imports*/
import { rules } from './rules.mjs';

/*BUILD:end*/

const RULE = Object.fromEntries(rules.map(r => [r.id, r]));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const blank = s => s.replace(/[^\n]/g, ' ');   // hide text but keep every position the same
const classes = new Set(kit.classes), tokens = new Set(kit.tokens);

/* ---------- Reading files ---------- */

// Index just past the bracket that closes the one at i. Skips quotes.
function closing(s, i, open, close) {
  let d = 0;
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '"' || c === "'" || c === '`') { const e = s.indexOf(c, i + 1); if (e < 0) return -1; i = e; continue; }
    if (c === open) d++; else if (c === close && --d === 0) return i + 1;
  }
  return -1;
}

const HTML_TAGS = new Set('a article aside audio b body button canvas code dd details dialog div dl dt em fieldset figure footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input kbd label legend li link main meta nav ol optgroup option output p path pre search section select small span strong style summary svg table tbody td textarea th thead tr u ul video'.split(' '));
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));

// A forgiving tag reader for HTML, JSX and markup inside JS strings.
// Returns [{ name, attrs: { key: { v, at, code } }, spread, at, end, parent, close }]
function readTags(src) {
  const out = [], stack = [], re = /<(\/?)([A-Za-z][\w.-]*)(?=[\s/>])/g;
  let m;
  while ((m = re.exec(src))) {
    const name = m[2], custom = /^[A-Z]/.test(name) || name.includes('-');
    if (!custom && !HTML_TAGS.has(name.toLowerCase())) continue;
    if (m[1]) {
      const i = stack.findLastIndex(t => t.name === name);
      if (i >= 0) { stack[i].close = m.index; stack.length = i; }
      continue;
    }
    const tag = { name, attrs: {}, spread: false, at: m.index, parent: stack.at(-1) || null, close: null };
    let i = re.lastIndex, ok = false, self = false;
    while (i < src.length) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '>') { ok = true; i++; break; }
      if (c === '/' && src[i + 1] === '>') { ok = self = true; i += 2; break; }
      if (c === '$' && src[i + 1] === '{') { const e = closing(src, i + 1, '{', '}'); if (e < 0) break; tag.spread = true; i = e; continue; }
      if (c === '{') { const e = closing(src, i, '{', '}'); if (e < 0) break; tag.spread = true; i = e; continue; }
      const k = /^[@:\w][\w:.@-]*/.exec(src.slice(i, i + 80));
      if (!k) break;
      const at = i; let key = k[0], v = '', code = false;
      i += key.length;
      const eq = /^\s*=\s*/.exec(src.slice(i, i + 20));
      if (eq) {
        i += eq[0].length;
        const q = src[i];
        if (q === '"' || q === "'") { const e = src.indexOf(q, i + 1); if (e < 0) break; v = src.slice(i + 1, e); tag.attrs[key] = { v, at: i + 1, code }; i = e + 1; continue; }
        if (q === '{') { const e = closing(src, i, '{', '}'); if (e < 0) break; v = src.slice(i + 1, e - 1); code = true; tag.attrs[key] = { v, at: i + 1, code }; i = e; continue; }
        const u = /^(\$\{[^}]*\}|[^\s>])+/.exec(src.slice(i, i + 400)); if (!u) break; v = u[0]; i += v.length;
      }
      tag.attrs[key] = { v, at, code };
    }
    if (!ok) continue;
    tag.end = i; out.push(tag); re.lastIndex = i;
    if (!self && !VOID.has(name.toLowerCase())) stack.push(tag);
  }
  return out;
}

// CSS rules as [{ sel, decls: [{ p, v, at }] }]. at is the position of the property.
function readCss(css, base = 0) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, blank);
  const out = [], stack = [{ sel: '', decls: [] }];
  let start = 0, depth = 0;
  const decl = end => {
    const t = css.slice(start, end), c = t.indexOf(':'), lead = t.length - t.trimStart().length;
    if (c > 0 && /^\s*[-\w]+\s*$/.test(t.slice(0, c))) stack.at(-1).decls.push({ p: t.slice(0, c).trim().toLowerCase(), v: t.slice(c + 1).trim(), at: base + start + lead });
  };
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '"' || c === "'") { const e = css.indexOf(c, i + 1); if (e < 0) break; i = e; }
    else if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1);
    else if (depth) continue;
    else if (c === ';') { decl(i); start = i + 1; }
    else if (c === '{') {
      const lead = css.slice(start, i), r = { sel: lead.trim(), at: base + start + lead.length - lead.trimStart().length, decls: [] };
      out.push(r); stack.push(r); start = i + 1;
    }
    else if (c === '}') { decl(i); if (stack.length > 1) stack.pop(); start = i + 1; }
  }
  if (stack[0].decls.length || !out.length) { decl(css.length); out.push(stack[0]); }
  return out;
}

// style="…" and style={{ … }} as declarations.
const UNITLESS = /^(opacity|z-index|flex|flex-grow|flex-shrink|order|line-height|font-weight|scale|zoom|--)/;
function readStyle(a) {
  if (!a.code) return readCss(a.v.replace(/\$\{[^}]*\}/g, m => '\u0001'.padEnd(m.length)), a.at)[0]?.decls ?? [];
  const out = [], re = /(['"]?)([\w-]+)\1\s*:\s*('[^']*'|"[^"]*"|-?[\d.]+)(?=\s*[,}\n])/g;
  for (const m of a.v.matchAll(re)) {
    const p = m[2].startsWith('--') ? m[2] : m[2].replace(/[A-Z]/g, c => '-' + c.toLowerCase());
    const v = /^['"]/.test(m[3]) ? m[3].slice(1, -1) : UNITLESS.test(p) || m[3] === '0' ? m[3] : m[3] + 'px';
    out.push({ p, v, at: a.at + m.index });
  }
  return out;
}

/* ---------- Suggestions ---------- */

const px = v => { const m = /^(-?[\d.]+)(px|rem|em)?$/.exec(v); return m ? +m[1] * (m[2] === 'rem' || m[2] === 'em' ? 16 : 1) : NaN; };
const nearest = (n, map) => Object.entries(map).reduce((a, b) => Math.abs(b[1] - n) < Math.abs(a[1] - n) ? b : a)[0];
const rgb = h => { h = h.slice(1); if (h.length < 6) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
function nearColor(hex, prop) {
  const want = /background|fill/.test(prop) ? /^surface|^accent$/ : /border|outline/.test(prop) ? /^border/ : /^content|^accent$/;
  let best = null, d = 60;
  for (const [name, h] of kit.colors) { if (!want.test(name)) continue; const a = rgb(h), b = rgb(hex); const x = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (x < d) { d = x; best = name; } }
  return best;
}
// The closest name by spelling, for typos and guesses.
function closest(word, list) {
  const dist = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(p[j] + 1, n[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = n; } return p[b.length]; };
  let best = null, d = Math.max(3, word.length * .34);
  for (const x of list) { const n = dist(word, x); if (n < d) { d = n; best = x; } }
  return best;
}

/* ---------- The checks ---------- */

const COLOR_PROP = /^(color|background|background-color|background-image|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline|outline-color|fill|stroke|caret-color|accent-color|text-decoration-color|text-decoration)$/;
const RAW_COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lch|lab|hwb)\(|(?<![\w-])(?:white|black|gray|grey|red|blue|green|orange|yellow|purple|pink)(?![\w-])/i;
const CONTROLS = 'btn|icon-btn|seg|chip|switch|switch-track|check|check-box|field|input|select|stepper|slider|toolbar|group|menu|dialog|tabs|tag|textarea|combo-btn|combo-pop|popover|toast|knob|fader';
const CONTROL_SEL = new RegExp(`\\.aa-(?:${CONTROLS})(?![\\w-])[^\\s>+~]*$`);
const LOOK = /^(background|background-color|color|border|border-color|border-width|border-style|border-radius|height|min-height|padding|padding-(left|right|top|bottom|inline|block)|font|font-size|font-weight|font-family|box-shadow)$/;
const OTHER_ICONS = /^(?:@phosphor-icons|phosphor-react|react-icons|lucide-react|lucide-static|@heroicons|@tabler\/icons|@radix-ui\/react-icons|@fortawesome|feather-icons|react-feather|@mui\/icons-material|@iconify)/;
const FIELDS = new Set(['input', 'select', 'textarea', 'TextField', 'Select', 'SearchField', 'Slider', 'Stepper', 'TextArea']);

function checkDecls(decls, sel, focusSels, add) {
  const names = decls.map(d => d.p);
  for (const d of decls) {
    const { p, at } = d;
    for (const m of d.v.matchAll(/var\(\s*(--aa-[\w-]+)(?=\s*[,)])/g)) checkToken(m[1], at, add);
    if (p.startsWith('--') || d.v.includes('\u0001')) continue;   // your own variables are where raw values belong
    let v = d.v.replace(/url\([^)]*\)/g, '').replace(/!important/, '').trim();
    for (let i; (i = v.indexOf('var(')) >= 0;) { const e = closing(v, i + 3, '(', ')'); if (e < 0) break; v = v.slice(0, i) + '\u0002' + v.slice(e); }

    if (p === 'box-shadow') { if (RAW_COLOR.test(v) && !/^inset|^0 0 0 /.test(v)) add('shadow', at, 'This shadow is written by hand.', 'Use var(--aa-shadow-raise), -float for menus, or -overlay for dialogs.'); }
    else if (COLOR_PROP.test(p)) {
      const m = RAW_COLOR.exec(v);
      if (m) { const near = m[0][0] === '#' && [4, 7].includes(m[0].length) ? nearColor(m[0], p) : null;
        add('color', at, `${m[0].endsWith('(') ? m[0] + '…)' : m[0]} isn't from the tokens.`, near ? `Closest: var(--aa-${near}).` : 'Pick a token by its job: surface, content or border.'); }
    }
    if (p === 'font-size' || p === 'font') {
      const m = /(?<![\w.-])[\d.]+(px|rem)/.exec(v), n = m && px(m[0]);
      if (m) add('font-size', at, Object.values(kit.fontSizes).includes(n) ? `${m[0]} is written by hand, so it won't grow on phones.` : `${m[0]} isn't one of the kit's text sizes.`, n <= 15 ? `Use var(--aa-font-${nearest(n, kit.fontSizes)}).` : 'Use class="aa-text" with data-role="heading", "title" or "display".');
    }
    if (p === 'font-weight' && /^(\d+|bold|bolder|lighter)$/.test(v) && !['400', '500'].includes(v)) add('font-weight', at, `Weight ${v} isn't in the kit.`, 'Use var(--aa-font-weight-medium), or -regular.');
    if (p === 'text-transform' && v === 'uppercase') add('uppercase', at, 'Uppercase text.', 'Write it in sentence case.');
    if (p === 'letter-spacing' && px(v) > 0) add('uppercase', at, 'Spaced-out letters.', 'Remove letter-spacing.');
    if (p === 'outline' && /^(none|0)$/.test(v)) {
      const base = sel.split(',').map(s => s.trim().replace(/:focus(-visible|-within)?/g, ''));
      const replaced = /:not\(:focus-visible\)/.test(sel) || (/:focus/.test(sel) && names.some(n => /^(box-shadow|border|border-color|background|background-color)$/.test(n))) || base.some(b => b && focusSels.some(f => b === f || b.startsWith(f + ' ')));
      if (!replaced) add('focus-ring', at, 'The focus ring is removed and nothing replaces it.', 'Delete this line, or add a :focus-visible style for the same element.');
    }
    if (/^(height|min-height)$/.test(p) && /\b100vh\b/.test(v) && !decls.some(o => o.p === p && /d?s?vh/.test(o.v) && /100[ds]vh/.test(o.v))) add('screen-height', at, '100vh hides content behind the browser bars on phones.', 'Use 100dvh.');
    if (/^(padding|margin|gap|row-gap|column-gap)(-|$)/.test(p)) {
      const odd = v.split(/[\s/]+/).find(x => /^-?[\d.]+(px|rem)$/.test(x) && Math.abs(px(x)) > 3 && px(x) % 4);
      if (odd) add('spacing', at, `${odd} is off the 4px step.`, `Use var(--aa-space-${nearest(Math.abs(px(odd)), kit.space)}).`);
    }
    if (/^border(-\w+-\w+)?-radius$/.test(p)) {
      const odd = v.split(/[\s/]+/).find(x => /^[\d.]+(px|rem)$/.test(x) && px(x) > 2 && px(x) < 99);
      if (odd) add('radius', at, `${odd} is written by hand.`, `Use var(--aa-radius-${nearest(px(odd), kit.radius)}).`);
    }
    if (p === 'transition' || p === 'transition-property') { if (/(^|,)\s*all\b/.test(v) || (p === 'transition' && /^[\d.]+m?s/.test(v))) add('transition-all', at, 'This animates every property.', 'Name what moves: opacity, transform, background.'); }
    if (p === 'transition' || p === 'transition-duration') {
      const m = /(?<![\w.-])([\d.]+)(ms|s)\b/.exec(v), ms = m && +m[1] * (m[2] === 's' ? 1000 : 1);
      if (ms > 10) add('motion', at, `${m[0]} is written by hand.`, `Use var(--aa-motion-${nearest(ms, kit.motion)}).`);
    }
  }
}

function checkToken(name, at, add) {
  const short = name.slice(5);
  if (has(kit.old, short)) add('old-token', at, `${name} is an old name.`, `Use --aa-${kit.old[short]}.`);
  else if (!tokens.has(short)) { const c = closest(short, kit.tokens); add('token', at, `${name} doesn't exist.`, c ? `Did you mean --aa-${c}?` : 'See the Color page for the names.'); }
}
function checkClass(name, at, add) {
  if (classes.has(name.slice(3))) return;
  const c = closest(name.slice(3), kit.classes);
  add('class', at, `${name} isn't in the kit.`, c ? `Did you mean aa-${c}?` : 'Use a class from the kit, or drop the aa- prefix for your own.');
}

function checkCss(css, base, add) {
  const all = readCss(css, base);
  const focusSels = all.filter(r => /:focus/.test(r.sel) && r.decls.some(d => /^(outline|box-shadow|border|border-color|background|background-color)$/.test(d.p) && !/^(none|0)$/.test(d.v)))
    .flatMap(r => r.sel.split(',').filter(s => s.includes(':focus')).map(s => s.replace(/:focus(-visible|-within)?.*$/, '').trim())).filter(Boolean);
  for (const r of all) {
    if (/^@(font-face|property|keyframes)/.test(r.sel)) continue;
    for (const m of r.sel.matchAll(/\.(aa-[\w-]+)/g)) checkClass(m[1], r.at + m.index, add);
    checkDecls(r.decls, r.sel, focusSels, add);
    if (r.sel.split(',').some(s => CONTROL_SEL.test(s.trim()))) {
      const d = r.decls.find(d => LOOK.test(d.p) && !/^(inherit|unset)$/.test(d.v));
      if (d) add('restyle', d.at, `This changes the look of a kit control (${d.p}).`, 'Use a variant or density, or set a token on the parent.');
    }
  }
}

function checkMarkup(src, add, { jsx }) {
  const tags = readTags(src);
  const fors = new Set(tags.flatMap(t => [t.attrs.for?.v, t.attrs.htmlFor?.v]).filter(Boolean));
  const primaries = new Map();
  for (const t of tags) {
    const a = t.attrs, n = t.name, low = n.toLowerCase();
    const val = k => a[k]?.v, on = k => has(a, k) && (a[k].code || a[k].v.trim() !== '');
    const clsA = a.class || a.className;
    const cls = new Set();
    if (clsA) {
      const v = clsA.v.replace(/\$\{[^}]*\}/g, m => '\u0001'.repeat(m.length));
      const parts = clsA.code ? [...v.matchAll(/(['"`])([^'"`]*)\1/g)].map(m => [m[2], m.index + 1]) : [[v, 0]];
      for (const [p, off] of parts) for (const m of p.matchAll(/[^\s]+/g)) {
        if (m[0].includes('\u0001')) continue;
        cls.add(m[0]);
        if (/^aa-[a-z][\w-]*$/.test(m[0])) checkClass(m[0], clsA.at + off + m.index, add);
      }
    }
    for (const k of ['style']) if (a[k]) checkDecls(readStyle(a[k]), '', [], add);

    // The text inside, without tags or code
    const inner = t.close === null ? '' : src.slice(t.end, t.close);
    const text = () => inner.replace(/\$?\{[^}]*\}/g, '\u0001').replace(/<kbd[\s\S]*?<\/kbd>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&\w+;/g, ' ').replace(/\s+/g, ' ').trim();
    const isBtn = low === 'button' && n !== 'IconButton' || cls.has('aa-btn');
    const isIconBtn = cls.has('aa-icon-btn') || n === 'IconButton';
    const kitBtn = isIconBtn || cls.has('aa-btn') || n === 'Button';

    if (isIconBtn && !t.spread && !(n === 'IconButton' ? on('label') : on('aria-label') || on('aria-labelledby'))) add('icon-label', t.at, 'This icon button has no name for screen readers.', n === 'IconButton' ? 'Add label="…" with what it does.' : 'Add aria-label with what it does.');

    if (FIELDS.has(n) && !t.spread && !/^(hidden|submit|button|reset|image)$/.test(val('type') || '')) {
      let p = t.parent, inside = false;
      for (; p; p = p.parent) if (p.name === 'label' || (/^[A-Z]/.test(p.name) && /Label|Field|Row/.test(p.name))) inside = true;
      const id = val('id'), dynamic = a.id && (a.id.code || /\$\{/.test(id));
      if (!inside && !on('aria-label') && !on('aria-labelledby') && !on('label') && !dynamic && !(id && fors.has(id))) add('field-label', t.at, 'This field has no label.', 'Wrap it in a <label>, or add aria-label.');
    }
    if (low === 'img' && !has(a, 'alt') && !t.spread) add('alt', t.at, 'This image has no description.', 'Add alt="…", or alt="" if it is only decoration.');
    if (/^(div|span|li)$/.test(n) && (a.onclick || a.onClick) && !on('role') && !t.spread) add('clickable', t.at, `A clickable <${n}> can't be reached with the keyboard.`, 'Use a <button>.');
    if (n === 'a' && a.href && !a.href.code && /^(#|javascript:.*)?$/i.test(a.href.v)) add('dead-link', a.href.at, 'This link goes nowhere.', 'Give it a real address, or use a <button>.');
    if (a['data-aa-tip'] && a.title) add('two-tooltips', a.title.at, 'Two tooltips will show.', 'Remove title.');
    if (kitBtn && n === 'IconButton' && a.title) add('two-tooltips', a.title.at, 'IconButton already shows its label as a tooltip.', 'Remove title.');

    if (kitBtn) for (const [k, react] of [['variant', 'variant'], ['size', 'size'], ['shape', 'shape']]) {
      const x = a[`data-${k}`] || (/^[A-Z]/.test(n) ? a[react] : null);
      if (x && !x.code && x.v && !x.v.includes('${') && !kit.button[k].includes(x.v)) add('variant', x.at, `There is no ${k} "${x.v}".`, `Use ${kit.button[k].join(', ')}.`);
    }
    if (isBtn || n === 'Button') {
      const s = text(), words = s.split(' ').filter(w => /[A-Za-z]{2}/.test(w));
      if (words.length > 1 && !s.includes('\u0001') && (words.every(w => /^[A-Z][a-z]+\W*$/.test(w)) || words.every(w => /^[A-Z]{3,}$/.test(w)))) add('sentence-case', t.at, `"${s}" is in title case.`, `Write "${s[0].toUpperCase() + s.slice(1).toLowerCase()}". If it's a name, leave it.`);
    }
    if ((isBtn || kitBtn) && /\p{Emoji_Presentation}|\uFE0F/u.test(inner)) add('emoji', t.at, 'An emoji is used as an icon here.', 'Use <i data-icon="…" aria-hidden="true"></i>.');
    if (low === 'svg' && t.parent) { const pc = (t.parent.attrs.class || t.parent.attrs.className)?.v || ''; if (/\baa-(icon-)?btn\b/.test(pc) || /^(Icon)?Button$/.test(t.parent.name)) add('drawn-icon', t.at, 'This icon is drawn by hand.', 'Use <i data-icon="…"> with a name from lucide.dev.'); }
    if (/(^|\s)ph(-(bold|fill|light|thin|duotone))?\s+ph-/.test(clsA?.v || '') || /(^|\s)fa[srlb]?\s+fa-/.test(clsA?.v || '')) add('icon-set', clsA.at, 'This icon comes from another set.', 'Use <i data-icon="…"> with a name from lucide.dev.');
    if (cls.has('aa-seg') && /^(off on|on off)$/i.test(text())) add('switch', t.at, 'This segmented control is an on/off choice.', 'Use .aa-switch.');

    if (kitBtn && (val('data-variant') === 'primary' || (/^[A-Z]/.test(n) && val('variant') === 'primary')) && t.parent) {
      const pc = (t.parent.attrs.class || t.parent.attrs.className)?.v || '', first = primaries.get(t.parent);
      if (!first) primaries.set(t.parent, t);
      else if (!/\baa-group\b/.test(pc) && t.parent.name !== 'Group' && !/[?:&|]/.test(src.slice(first.close ?? first.end, t.at).replace(/<[^>]*>/g, ''))) add('one-primary', t.at, 'Two primary buttons sit side by side.', 'Keep the main one, and drop the variant on the other.');
    }
    if (low === 'meta' && val('name') === 'viewport' && /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(?!\d)/i.test(val('content') || '')) add('zoom', t.at, 'This stops people from zooming in.', 'Remove user-scalable and maximum-scale.');
  }
  if (!jsx) { const head = tags.find(t => t.name === 'head'); if (head && !tags.some(t => t.name === 'meta' && t.attrs.name?.v === 'viewport')) add('viewport', head.at, 'This page has no viewport tag, so phones show it shrunk.', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.'); }
}

function checkScript(js, base, add) {
  const code = js.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/(^|[\s;{}(),])\/\/[^\n]*/g, blank);
  const bare = code.replace(/(['"])(?:\\.|(?!\1)[^\\\n])*\1/g, blank);   // words inside strings don't run
  for (const m of bare.matchAll(/(?<![\w.$'"`-])(window\.)?(alert|confirm|prompt)\(/g)) {
    if (/function\s*$/.test(code.slice(Math.max(0, m.index - 12), m.index))) continue;
    if (!m[1] && new RegExp(`(function|const|let|var)\\s+${m[2]}\\b|[{,]\\s*${m[2]}\\s*[,}]`).test(code)) continue;
    add('browser-dialog', base + m.index, `${m[2]}() opens the browser's own pop-up.`, 'Use .aa-confirm, a dialog, or AA.toast() with Undo.');
  }
  for (const m of code.matchAll(/(?:from|import|require\()\s*(['"])([^'"\n]+)\1/g)) if (OTHER_ICONS.test(m[2])) add('icon-set', base + m.index, `${m[2]} is another icon package.`, "Use <Icon name=\"…\" /> from aa-controls.");
}

// The kit's own files pasted into a page are not the page's work.
const KIT_CSS = /\/\* aa-controls tokens\. Generated by build\.mjs[\s\S]*?(?:\/\* end aa-controls \*\/|$)/;
const KIT_JS = /^\s*(?:\/\/|\/\*+)\s*(?:aa-controls|icons\.js|aa\.js)/;

export function check(src, file, { off = [] } = {}) {
  const found = [], seen = new Set(), ext = extname(file).toLowerCase();
  const starts = [0]; for (let i = 0; i < src.length; i++) if (src[i] === '\n') starts.push(i + 1);
  const lineOf = at => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= at) lo = mid; else hi = mid - 1; } return lo + 1; };
  const lines = src.split('\n');
  const allows = (text, tag, id) => { const m = new RegExp(`${tag}(?!-)\\s+([\\w, -]+)`).exec(text || ''); return !!m && m[1].split(/[\s,]+/).includes(id); };
  const fileOff = lines.filter(l => l.includes('aa-ignore-file'));
  const add = (id, at, what, fix) => {
    const line = lineOf(at), key = `${id}:${line}:${what}`;
    if (off.includes(id) || seen.has(key) || fileOff.some(l => allows(l, 'aa-ignore-file', id))) return;
    if (allows(lines[line - 1], 'aa-ignore', id) || allows(lines[line - 2], 'aa-ignore', id)) return;
    seen.add(key); found.push({ id, level: RULE[id].level, line, what, fix });
  };
  if (ext === '.css') checkCss(src.replace(KIT_CSS, blank), 0, add);
  else if (/^\.(html?|svelte|vue|astro)$/.test(ext)) {
    let page = src.replace(/<!--[\s\S]*?-->/g, blank);
    page = page.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (all, o, css, c, at) => { checkCss(css.replace(KIT_CSS, blank), at + o.length, add); return o + blank(css) + c; });
    page = page.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (all, o, js, c, at) => { if (KIT_JS.test(js)) return o + blank(js) + c; checkScript(js, at + o.length, add); return all; });
    checkMarkup(page, add, { jsx: false });
  } else { checkScript(src, 0, add); checkMarkup(src.replace(/\/\*[\s\S]*?\*\//g, blank), add, { jsx: true }); }
  return found.sort((a, b) => a.line - b.line);
}

/* ---------- Command line ---------- */

const EXT = /\.(html?|css|jsx?|tsx?|svelte|vue|astro)$/i;
const SKIP = /(^|\/)(node_modules|dist|build|out|coverage|vendor|\.[^/]+)(\/|$)|\.min\.|\.d\.ts$|\.(test|spec|config)\.|(^|\/)(aa-check\.mjs|aa-controls\.css|tokens\.css|components\.css|extras\.css|music\.css|icons\.js|aa\.js)$/;

const git = (cwd, ...args) => { try { return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }); } catch { return null; } };
function config(dir) {
  for (let d = resolve(dir); ; d = dirname(d)) {
    const f = join(d, '.aa-guardrails.json');
    if (existsSync(f)) { try { return { off: [], ignore: [], ...JSON.parse(readFileSync(f, 'utf8')), root: d }; } catch { console.error(`${f} isn't valid JSON, so it was skipped.`); } }
    if (d === dirname(d)) return { off: [], ignore: [], root: resolve(dir) };
  }
}
function walk(dir) {
  const listed = git(dir, 'ls-files', '-co', '--exclude-standard', '-z');
  if (listed !== null) return listed.split('\0').filter(Boolean).map(f => join(dir, f)).filter(f => existsSync(f));
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => SKIP.test(e.name) ? [] : e.isDirectory() ? walk(join(dir, e.name)) : e.isFile() ? [join(dir, e.name)] : []);
}
// Line numbers changed since the last commit. null means all of them (a new file, or no git).
function changedLines(file) {
  const dir = dirname(file);
  if (git(dir, 'ls-files', '--error-unmatch', '--', basename(file)) === null) return null;
  const diff = git(dir, 'diff', '-U0', 'HEAD', '--', basename(file));
  if (diff === null) return null;
  const set = new Set();
  for (const m of diff.matchAll(/^@@ [^+]*\+(\d+)(?:,(\d+))? @@/gm)) for (let i = 0; i < +(m[2] ?? 1); i++) set.add(+m[1] + i);
  return set;
}
const show = (f, x) => `  ${x.level === 'must' ? 'fix ' : 'note'}  ${f}:${x.line}  ${x.what} ${x.fix}  [${x.id}]`;

function runHook() {
  let input; try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { return 0; }
  const t = input.tool_input || {}, file = t.file_path && resolve(input.cwd || '.', t.file_path);
  if (!file || !EXT.test(file) || !existsSync(file)) return 0;
  const cfg = config(dirname(file)), rel = relative(cfg.root, file);
  if (SKIP.test(relative(input.cwd || dirname(file), file)) || cfg.ignore.some(i => rel.startsWith(i))) return 0;
  const src = readFileSync(file, 'utf8');
  // Only what this edit wrote, so old code never gets in the way.
  const texts = (t.edits || [t]).map(e => e.new_string).filter(Boolean);
  let only = null;
  if (texts.length) { only = new Set(); for (const s of texts) for (let i = src.indexOf(s); i >= 0; i = src.indexOf(s, i + s.length)) { const l = src.slice(0, i).split('\n').length; s.split('\n').forEach((_, k) => only.add(l + k)); } }
  else if ('new_string' in t || t.edits) return 0;   // only removed text
  else only = changedLines(file);
  const found = check(src, file, cfg).filter(x => !only || only.has(x.line));
  if (!found.some(x => x.level === 'must')) return 0;
  console.error(`Design system guardrails: fix these before going on.\n${found.slice(0, 20).map(x => show(rel, x)).join('\n')}${found.length > 20 ? `\n  and ${found.length - 20} more` : ''}\nIf one is deliberate (artwork, a brand color), add a comment on the line: aa-ignore <rule> and why.`);
  return 2;
}

function init() {
  const here = fileURLToPath(import.meta.url), root = process.cwd(), installed = join(root, 'node_modules/aa-controls/aa-check.mjs');
  let path = 'node_modules/aa-controls/aa-check.mjs';
  mkdirSync(join(root, '.claude'), { recursive: true });
  if (!existsSync(installed)) { path = '.claude/aa-check.mjs'; if (resolve(path) !== here) copyFileSync(here, join(root, path)); }
  const f = join(root, '.claude/settings.json');
  let s = {};
  if (existsSync(f)) try { s = JSON.parse(readFileSync(f, 'utf8')); } catch { console.error('.claude/settings.json isn\'t valid JSON. Fix it, then run this again.'); return 1; }
  const list = ((s.hooks ??= {}).PostToolUse ??= []);
  const command = `node "$CLAUDE_PROJECT_DIR/${path}" --hook`;
  const mine = list.flatMap(h => h.hooks || []).find(h => /aa-check\.mjs/.test(h.command || ''));
  if (mine) mine.command = command; else list.push({ matcher: 'Edit|Write|MultiEdit', hooks: [{ type: 'command', command }] });
  writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
  console.log(`Guardrails are on. Claude Code runs ${path} after each edit in this project.`);
  return 0;
}

function main(args) {
  if (args[0] === 'init') return init();
  if (args.includes('--hook')) return runHook();
  if (args.includes('--list')) { for (const r of rules) console.log(`${r.level === 'must' ? 'fix ' : 'note'}  ${r.id.padEnd(16)} ${r.title}. Not ${r.bad} but ${r.good}`); return 0; }
  const changed = args.includes('--changed'), paths = args.filter(a => !a.startsWith('--'));
  const cfg = config('.'), files = [];
  for (const p of paths.length ? paths : ['.']) {
    if (!existsSync(p)) { console.error(`${p} doesn't exist.`); return 1; }
    if (statSync(p).isDirectory()) files.push(...walk(resolve(p)).filter(f => EXT.test(f) && !SKIP.test(relative(resolve(p), f)))); else files.push(resolve(p));
  }
  let must = 0, should = 0;
  for (const f of files) {
    if (cfg.ignore.some(i => relative(cfg.root, f).startsWith(i))) continue;
    const only = changed ? changedLines(f) : null;
    for (const x of check(readFileSync(f, 'utf8'), f, cfg)) { if (only && !only.has(x.line)) continue; x.level === 'must' ? must++ : should++; console.log(show(relative('.', f), x)); }
  }
  console.log(`${must || should ? '\n' : ''}${files.length} file${files.length === 1 ? '' : 's'} checked: ${must} to fix, ${should} note${should === 1 ? '' : 's'}.`);
  return must ? 1 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) process.exitCode = main(process.argv.slice(2));
