// Run: node guardrails/test.mjs   Every rule must catch its bad example and stay quiet on the good one.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { check } from '../aa-check.mjs';
import { rules } from './rules.mjs';

const ids = (src, file = 'a.html') => check(src, file).map(x => x.id);
const cases = {   // rule: [file, bad, good]
  color: ['a.css', '.x { color: #6b6b6b }', '.x { color: var(--aa-content-secondary); --brand: #ff0000; background: var(--aa-surface-raised, #fff) }'],
  token: ['a.css', '.x { color: var(--aa-text-muted) }', '.x { color: var(--aa-content-secondary); height: var(--aa-h) }'],
  'old-token': ['a.css', '.x { color: var(--aa-ink) }', '.x { color: var(--aa-content-primary) }'],
  'font-size': ['a.jsx', '<p style={{ fontSize: 13.5 }}>a</p>', "<p style={{ fontSize: 'var(--aa-font-size-md)' }}>a</p>"],
  'font-weight': ['a.css', '.x { font-weight: 700 }', '.x { font-weight: 500 }'],
  uppercase: ['a.css', '.x { text-transform: uppercase }', '.x { text-transform: none; letter-spacing: -.01em }'],
  'sentence-case': ['a.html', '<button class="aa-btn">Export All Takes</button>', '<button class="aa-btn">Export PNG</button><button class="aa-btn">Export all takes</button>'],
  class: ['a.html', '<b class="aa-button">x</b>', '<b class="aa-btn mine">x</b>'],
  variant: ['a.jsx', '<Button variant="tertiary">x</Button>', '<Button variant="ghost" size="sm">x</Button>'],
  restyle: ['a.css', '.side .aa-btn { border-radius: var(--aa-radius-lg) }', '.side .aa-btn { margin-left: auto } .aa-btn .mine { color: var(--aa-accent) }'],
  'one-primary': ['a.html', '<div class="aa-actions"><button class="aa-btn" data-variant="primary">A</button><button class="aa-btn" data-variant="primary">B</button></div>', '<div class="aa-actions"><button class="aa-btn">A</button><button class="aa-btn" data-variant="primary">B</button></div>'],
  switch: ['a.html', '<div class="aa-seg"><label><input type="radio"><span>Off</span></label><label><input type="radio"><span>On</span></label></div>', '<div class="aa-seg"><label><input type="radio"><span>Low</span></label></div>'],
  'browser-dialog': ['a.js', 'if (confirm("Delete?")) go();', 'AA.toast("Saved"); // alert("x")\nmodal.confirm(); const s = "please confirm(x)";'],
  'icon-set': ['a.jsx', 'import { X } from "lucide-react";', 'import { Icon } from "aa-controls";'],
  'drawn-icon': ['a.html', '<button class="aa-btn"><svg></svg>Go</button>', '<svg></svg><button class="aa-btn"><i data-icon="share"></i>Go</button>'],
  emoji: ['a.html', '<button class="aa-btn">🗑️ Delete</button>', '<p>🎉</p><button class="aa-btn">Next →</button>'],
  'icon-label': ['a.html', '<button class="aa-icon-btn"><i data-icon="x"></i></button>', '<button class="aa-icon-btn" aria-label="Close"></button>'],
  'field-label': ['a.html', '<input placeholder="Name">', '<label>Name <input></label><label for="q">Q</label><input id="q"><input type="hidden"><input aria-label="Z">'],
  'focus-ring': ['a.css', 'a:focus { outline: none }', 'a { outline: none } a:focus-visible { outline: 2px solid var(--aa-accent) }'],
  alt: ['a.html', '<img src="a.png">', '<img src="a.png" alt="">'],
  clickable: ['a.jsx', '<div onClick={() => a > b}>x</div>', '<button onClick={() => a > b}>x</button>'],
  'dead-link': ['a.html', '<a href="#">x</a>', '<a href="#top">x</a><a href="/">y</a>'],
  'two-tooltips': ['a.html', '<button data-aa-tip="Undo" title="Undo">x</button>', '<button data-aa-tip="Undo">x</button>'],
  viewport: ['a.html', '<html><head><title>x</title></head></html>', '<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head></html>'],
  zoom: ['a.html', '<meta name="viewport" content="width=device-width, user-scalable=no">', '<meta name="viewport" content="width=device-width, initial-scale=1">'],
  'screen-height': ['a.css', '.x { min-height: 100vh }', '.x { height: 100vh; height: 100dvh }'],
  spacing: ['a.css', '.x { gap: 15px }', '.x { gap: 16px; padding: 2px var(--aa-space-2); margin: 0 auto }'],
  radius: ['a.css', '.x { border-radius: 10px }', '.x { border-radius: 50% } .y { border-radius: var(--aa-radius-md) }'],
  shadow: ['a.css', '.x { box-shadow: 0 4px 20px rgb(0 0 0 / .3) }', '.x { box-shadow: var(--aa-shadow-float) }'],
  'transition-all': ['a.css', '.x { transition: all var(--aa-motion-fast) }', '.x { transition: opacity var(--aa-motion-fast) }'],
  motion: ['a.css', '.x { transition: opacity .35s }', '.x { transition: opacity var(--aa-motion-fast) }'],
};
for (const r of rules) {
  const [file, bad, good] = cases[r.id] ?? assert.fail(`no test for ${r.id}`);
  assert.deepEqual([...new Set(ids(bad, file))], [r.id], `${r.id} should catch: ${bad}`);
  assert.deepEqual(ids(good, file), [], `${r.id} should allow: ${good}`);
}
// Every rule has a pair of pictures on the docs page.
globalThis.window = {};
new Function(readFileSync(new URL('./examples.js', import.meta.url), 'utf8'))();
assert.deepEqual(Object.keys(window.AA_EXAMPLES).sort(), rules.map(r => r.id).sort());
// The markup we tell Claude to write has to pass its own check.
const skill = readFileSync(new URL('../claude/SKILL.md', import.meta.url), 'utf8');
for (const [, html] of skill.matchAll(/```html\n([\s\S]*?)```/g)) assert.deepEqual(check(html, 'skill.html'), []);
// Kit files pasted into a page don't count, and the page's own CSS after them does.
const kit = readFileSync(new URL('../aa-controls.css', import.meta.url), 'utf8');
assert.deepEqual(ids(`<style>${kit}\n.x { color: #123456 }</style>`), ['color']);
// Allowing a line or a file
assert.deepEqual(ids('.x { color: #123456 } /* aa-ignore color: artwork */', 'a.css'), []);
assert.deepEqual(ids('/* aa-ignore color: artwork */\n.x { color: #123456 }\n.y { color: #123456 }', 'a.css'), ['color']);
assert.deepEqual(ids('/* aa-ignore-file color */\n\n\n.y { color: #123456 }', 'a.css'), []);
// Line numbers, markup inside JS strings, and TypeScript that looks like tags
assert.equal(check('a\n<style>\n.x {\n  color: #123456;\n}</style>', 'a.html')[0].line, 4);
assert.deepEqual(ids('<script>el.innerHTML = `<button class="aa-icon-btn" ${x}><i></i></button><a href="#">x</a>`</script>'), ['dead-link']);
assert.deepEqual(ids('const [a, b] = useState<string>(null); if (a < b && c > d) x();', 'a.tsx'), []);
console.log(`${rules.length} rules pass`);
