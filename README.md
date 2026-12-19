# aa-controls

A small design system for HTML and React: design tokens, CSS components, a light JavaScript helper and React components. One set of styles shared across every tool and prototype.

Open `index.html` in a browser to see every component (this is the demo and docs page).

## Use it in plain HTML (no build step)

Load it by link, pinned to a version. To update, change the version.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.24.0/aa-controls.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.24.0/icons.css">
<script src="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.24.0/icons.js" defer></script>   <!-- draws icons as crisp SVG -->
<script src="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.24.0/aa.js" defer></script>   <!-- only for sliders, knobs, menus, dialogs, toasts and the like -->
<html data-aa-theme="light" data-aa-palette="neutral" data-aa-accent="blue">
```

Add `extras.css` or `music.css` after the main file when a page needs them.

## Use it in a React project

```sh
npm install github:artlzo/aa-design-system
```

```jsx
import 'aa-controls/aa-controls.css';
import 'aa-controls/icons.css';
import 'aa-controls/icons.js';
import 'aa-controls/aa.js';
import { Button, Icon } from 'aa-controls';

<Button variant="primary"><Icon name="export" />Export</Button>
```

## Icons

Icons come from [Phosphor](https://phosphoricons.com) (MIT), loaded by `icons.css`; add `icons.js` and they are drawn as SVG, which is crisper than the font on every screen. Regular is the default weight; set `data-aa-icon-weight="bold"` or `"light"` on `<html>` (or any container) to change it, never per icon. Fill is only for play, pause and "on" states. Find a name on phosphoricons.com, then:

```html
<button class="aa-icon-btn" aria-label="Settings"><i class="ph ph-gear-six" aria-hidden="true"></i></button>
<i class="ph-fill ph-play aa-icon" aria-hidden="true"></i>
```

In React: `<Icon name="gear-six" />`, `<Icon name="play" fill />`. Inside controls, icons take the control's size; on their own, `aa-icon` (with `data-size="sm|lg"`) sets it.

## Tooltips

`data-tip="Undo"` on any control shows a tooltip. If your app has its own tooltips, put `data-aa-tips="off"` on `<html>` so only one shows. Don't put `title` and `data-tip` on the same element.

## Change it

- Tokens (colors, spacing, radius, type, motion): edit `build.mjs`, then run `npm run build`.
- Components: edit `components.css` (or `extras.css`, `music.css`), then run `npm run build`.
- React wrappers: edit `react/index.jsx`, then run `npm run build`.

Never edit `tokens.css`, `tokens.json`, `aa-controls.css` or `react/index.js` by hand: the build writes them.

## For Claude

`claude/SKILL.md` holds the rules and markup Claude follows when it builds anything with this kit.
