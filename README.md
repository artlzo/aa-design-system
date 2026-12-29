# aa-controls

A small design system for HTML and React: design tokens, CSS components, a light JavaScript helper and React components. One set of styles shared across every tool and prototype.

Open `index.html` in a browser to see every component (this is the demo and docs page).

## Use it in plain HTML (no build step)

Load it by link, pinned to a version. To update, change the version.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.31.0/aa-controls.css">
<script src="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.31.0/icons.js" defer></script>   <!-- draws the icons -->
<script src="https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.31.0/aa.js" defer></script>   <!-- only for sliders, knobs, menus, dialogs, toasts and the like -->
<html data-aa-theme="light" data-aa-palette="neutral" data-aa-accent="blue">
```

Add `extras.css` or `music.css` after the main file when a page needs them.

## Use it in a React project

```sh
npm install github:artlzo/aa-design-system
```

```jsx
import 'aa-controls/aa-controls.css';
import 'aa-controls/icons.js';
import 'aa-controls/aa.js';
import { Button, Icon } from 'aa-controls';

<Button variant="primary"><Icon name="share" />Export</Button>
```

## Icons

Icons come from [Lucide](https://lucide.dev) (ISC), drawn by `icons.js`. One line thickness for everything: the `--aa-icon-stroke` token (1.75). Fill only for play, pause and "on" states. Find a name on lucide.dev, then:

```html
<button class="aa-icon-btn" aria-label="Settings"><i data-icon="settings" aria-hidden="true"></i></button>
<i data-icon="play" data-icon-fill class="aa-icon" aria-hidden="true"></i>
```

In React: `<Icon name="settings" />`, `<Icon name="play" fill />`. Inside controls, icons take the control's size; on their own, `aa-icon` (with `data-size="sm|lg"`) sets it.

## Search and ⌘K

A search field filters a list on the page with `data-aa-filter="listId"`. A command palette is a `<dialog class="aa-dialog aa-cmd" data-aa-hotkey="k">` with a list of options; `data-href` on an option makes it a link. Copy the markup from the Search and Command palette pages of the docs. In React: `<SearchField>`, `<SearchButton palette="cmd">` and `<CommandPalette id="cmd" commands={…} onRun={…}>`. All of them need `aa.js`.

## Phones

Nothing to set. On a touch screen every density steps up: compact 36px, regular 44px, roomy 48px. The page needs `<meta name="viewport" content="width=device-width, initial-scale=1">`. Use `data-sheet="bottom"` on a dialog for a bottom sheet.

## Tooltips

`data-aa-tip="Undo"` on any control shows a tooltip. It never reacts to an app's own `data-tip` or `title`, so you won't get two; `data-aa-tips="off"` on `<html>` turns the kit's tooltips off entirely.

## Guardrails

`aa-check.mjs` checks HTML, CSS and React files against the kit's rules: made-up classes and tokens, hand-written colors, icon buttons with no name, and so on. Turned on in a project, it runs after each edit Claude Code makes and hands back what to fix. It needs Node 18 and nothing else.

```sh
npx aa-check init            # React project with aa-controls installed

curl -fsSLO https://cdn.jsdelivr.net/gh/artlzo/aa-design-system@v0.31.0/aa-check.mjs   # plain HTML project
node aa-check.mjs init && rm aa-check.mjs
```

`init` adds a hook to the project's `.claude/settings.json` (and, without npm, keeps a copy of the checker in `.claude/`). By hand: `node aa-check.mjs` checks the folder, `--changed` only lines changed since the last commit, `--list` prints the rules.

A `fix` fails the check, a `note` doesn't. Allow one line with a comment, `aa-ignore color: album art`; a file with `aa-ignore-file color`; a project with `.aa-guardrails.json`: `{ "off": ["spacing"], "ignore": ["src/art/"] }`.

## Change it

- Tokens (colors, spacing, radius, type, motion): edit `build.mjs`, then run `npm run build`.
- Components: edit `components.css` (or `extras.css`, `music.css`), then run `npm run build`.
- Guardrails: edit `guardrails/rules.mjs` (the list) and `guardrails/check.mjs` (how each is found), then run `npm run build` and `npm test`.
- React wrappers: edit `react/index.jsx`, then run `npm run build`.

Never edit `tokens.css`, `tokens.json`, `aa-controls.css`, `aa-check.mjs`, `guardrails/rules.js` or `react/index.js` by hand: the build writes them.

## For Claude

`claude/SKILL.md` holds the rules and markup Claude follows when it builds anything with this kit.
