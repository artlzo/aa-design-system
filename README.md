# aa-controls

A small design system for HTML and React: design tokens, CSS components, a light JavaScript helper and React components. One set of styles shared across every tool and prototype.

Open `index.html` in a browser to see every component (this is the demo and docs page).

## Use it in plain HTML (no build step)

Load it by link, pinned to a version. To update, change the version.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.20.0/aa-controls.css">
<script src="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.20.0/aa.js" defer></script>   <!-- only for sliders, knobs, menus, dialogs, toasts and the like -->
<html data-aa-theme="light" data-aa-palette="neutral" data-aa-accent="blue">
```

Add `extras.css` or `music.css` after the main file when a page needs them.

## Use it in a React project

```sh
npm install github:artlzo/aa-design-system
```

```jsx
import 'aa-controls/aa-controls.css';
import 'aa-controls/aa.js';
import { Button, Switch } from 'aa-controls';

<Button variant="primary">Export</Button>
```

## Change it

- Tokens (colors, spacing, radius, type, motion): edit `build.mjs`, then run `npm run build`.
- Components: edit `components.css` (or `extras.css`, `music.css`), then run `npm run build`.
- React wrappers: edit `react/index.jsx`, then run `npm run build`.

Never edit `tokens.css`, `tokens.json`, `aa-controls.css` or `react/index.js` by hand: the build writes them.

## For Claude

`claude/SKILL.md` holds the rules and markup Claude follows when it builds anything with this kit.
