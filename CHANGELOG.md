# Changelog

## 0.31.0
- Guardrails: `aa-check.mjs` checks HTML, CSS and React files against 31 of the kit's rules. `init` turns it on in a project, so it runs after each edit Claude Code makes and hands back what to fix. 22 rules must be fixed, 9 are notes. One file, no dependencies, works without npm.
- The token and class lists it uses are generated from the kit's CSS by `npm run build`. `npm test` checks every rule against a good and a bad example.
- `claude/SKILL.md`: how to use the guardrails, and its own examples now have labels on fields and `data-icon` icons.
- Docs site: a Guardrails page, with a wrong and a right picture for every rule.

## 0.30.0
- Search field: `.aa-search` on `.aa-field` adds a clear button (Esc clears too). `data-aa-filter="listId"` on the input hides the items of a list that don't match, with a `data-aa-filter-empty` line for no results.
- Search button: `.aa-search-btn` looks like the field and opens the command palette. Its key reads ⌘K on a Mac and Ctrl K elsewhere (`data-aa-mod`), and hides on touch.
- Command palette: best matches come first, every typed word counts in any order, accents don't matter. New on an option: `data-keywords` and `data-href`. The palette now closes before `aa-command` fires. On a Mac only ⌘K opens it, because Ctrl K deletes text there.
- React: `SearchField` and `SearchButton`; `CommandPalette` takes `href`, `keywords` and `hint` per command, and has its search icon and key hints.
- Fixed: `icons.js` was missing from the npm install, so React projects couldn't import it.
- Docs site: search with ⌘K, or the button in the sidebar and the phone's top bar.

## 0.29.0
- Segmented control (`.aa-seg`): a gray tray with the pick on a raised white tile, instead of a hairline box with a gray fill. The tile slides to the new pick. Same markup. In Safari the slide needs `aa.js` (or the React component); Chrome and Edge slide with the CSS alone. Browsers without CSS anchor positioning get the new look without the slide, and so does anyone with reduced motion on.
- Tray button groups match the new look. Contained toolbars and the stepper keep their hairline edge.
- New tokens: `--aa-shadow-tile`, `--aa-motion-slide` (220ms).

## 0.27.0
- Text links (`.aa-link`): the underline is a clear mid gray (half the text color) instead of a very pale one, so links are easy to spot. The line sits a little closer to the text, so it always breaks cleanly around the tails of g, y and p, at every size. Same class. Link buttons follow on hover.

## 0.26.0
Phones and touch screens. Mouse and trackpad sizes are unchanged.
- Touch sizes: on `(pointer: coarse)` the size tokens step up, so compact is 36px, regular 44px and roomy 48px (was 28, 36 and 36). Icons, text, radii and padding step up with them. The values are in `build.mjs` under `tokens.touch`. An app that sets `--aa-h` itself keeps its own size.
- Fixed-size parts grow on touch too: switch, checkbox, swatches, small material dots, slider and fader thumbs, tags, drag grips, section actions, toast and alert buttons.
- Narrow screens: toolbars and tabs scroll sideways instead of widening the page (a toolbar with a menu in it wraps), dialog buttons share the width, side sheets leave a strip to tap closed, toasts span the screen above the home bar.
- Ghost selects are as wide as the picked option, so the chevron sits next to the text. Letters like y and g no longer get clipped in a select on iOS.
- New: `data-sheet="bottom"`, a bottom sheet.
- Hover styles only apply where there is a real pointer, so nothing stays highlighted after a tap. Tooltips don't show on touch.
- `aa.js`: menus, popovers and select lists slide back on screen when they would run past an edge; holding a finger on `data-aa-context` opens its menu (iOS never did).

## 0.25.0
- Icons are Lucide (lucide.dev), the line icons Ritmo used before. Markup: `<i data-icon="settings">`, drawn by `icons.js`; `data-icon-fill` for play, pause and "on" states. One line thickness for everything: the new `--aa-icon-stroke` token (1.75). The icon CSS lives in `aa-controls.css`, so `icons.css` is no longer needed (it stays, empty, so old links load). Phosphor and the icon weight setting are gone.
- Tooltips are `data-aa-tip` (was `data-tip`), so an app with its own `data-tip` tooltips never shows a second one.

## 0.24.0
- Icons are back to Regular by default (Bold read heavy on screen). `data-aa-icon-weight="bold"` still switches a page to Bold.
- Icons can be drawn as SVG: add `icons.js` after `icons.css`. Same markup; crisper than the icon font on every screen and at small sizes. The font still shows until the SVG lands.
- Fixed: button groups (tray look, segmented buttons) had no colors unless something above set them. `.aa-group` now gets the style colors like every control.
- Tooltips: `data-aa-tips="off"` on `<html>` turns off the kit's tooltips for apps that have their own. React's IconButton no longer sets `title` (it showed a second, native tooltip).

## 0.23.0
- Icons are Bold by default (a 1.5px line at 16px, close to Ritmo's old icons). One setting changes the weight for a page or part of one: `data-aa-icon-weight="regular|light|bold"`. Markup is unchanged.

## 0.22.0
- Neutral's page color is a light gray (#F8F8F8), so white panels and the paper stand out; a sidebar can use it. Fields in the inverse style stay white.
- New token `--aa-border-subtle` for light dividers inside a panel, in every palette.
- Accents: Ritmo's picks for blue, green, orange, purple and magenta, plus red, yellow and cyan from the same family, replacing Flexoki's. Each passes 4.5:1 for its text pairs in light and dark.

## 0.21.0
- Icons: Phosphor, loaded by the new `icons.css`. Regular weight everywhere, Fill for play, pause and "on" states. Every control that sizes an icon sizes a Phosphor icon too.
- React: `<Icon name="…" />`.
- Demo page: an Icons page.

## 0.20.0
- First version in this repo, copied as-is from aa-controls v0.20.
- Added package.json so React projects can install it from GitHub, and a compiled `react/index.js`.
