---
name: aa-controls
description: Art's shared UI controls. Use for any page, artifact, prototype or app Claude builds for Art that has buttons, icon buttons, toolbars, segmented controls, chips, switches, inputs, selects, steppers, sliders, dialogs, sheets, toasts, popovers, a command palette, progress or file drop. Use the markup below; don't invent new control styles.
---

# aa-controls

One CSS file, plain HTML markup, data attributes for options. Works in plain HTML, React and Claude artifacts.

## Load it

- Paste `aa-controls.css` into a `<style>` tag (artifacts and one-file pages), or link it.
- Add `icons.js` for icons (Lucide); the CSS for them is already in `aa-controls.css`.
- Add `aa.js` when the page has sliders, knobs, an XY pad, a waveform region, a custom select, a search field, popovers, toasts, a command palette or a drop zone.
- Set the look once on `<html>` or the panel: `data-aa-style="line" data-aa-density="regular"`. Theming works like Ritmo: `data-aa-theme` (light or dark, leave off for system), `data-aa-palette` (neutral by default; warm, slate, contrast) and `data-aa-accent` (mono by default, which follows primary content; red, orange, yellow, green, cyan, blue, purple, magenta only on purpose). Set palette and accent on the same element.
- When a project has a settings screen, offer the same three rows Ritmo has: Appearance as a full-width `.aa-seg`, Theme as `.aa-theme-cards` with `.aa-theme-prev[data-aa-palette]` previews, Accent as `.aa-swatches`.

## Rules

- Use the markup below. Don't restyle controls per page; change a token instead.
- Use sentence case for every label. No uppercase, no letter-spacing.
- Keep switch labels fixed ("Enabled"). Don't swap the label between on and off.
- Use a switch for on/off. Don't use an Off/On segmented control for it.
- Use a segmented control for 2–4 short options, chips for more, a select for long lists.
- Show chip selection inside the chip. Tint is the default; use check or solid only on purpose. Don't pair a chip with a separate checkbox.
- Keep checkboxes square. A round box reads as a radio button.
- Use a checkbox for a yes/no option in a list or form; use a switch for a setting that applies at once.
- Put settings in `.aa-panel` with `.aa-row`: label left, control right.
- Give every icon button an `aria-label`.
- Use the accent only for value and "on" (slider fill, switch on, primary button, focus). Don't color text or icons with it for decoration.
- Icons in buttons: put the icon before the label to lead or after it to trail (an arrow for "go on", a chevron for a menu). Don't put icons on both sides.
- Buttons by weight: primary (one per view), outline (default `.aa-btn`), secondary (gray fill), ghost (quiet until hover), link (text, underline on hover), destructive.
- Use `.aa-group` to join related actions into one shape. Put `.aa-group-sep` between filled buttons. Use `data-single` on a group whose buttons act like one choice.
- Pick one group look and keep it: outline (default, joined edges), `data-variant="tray"` (buttons on a track, pressed lifts onto a tile, the same 2px inset and height as `.aa-seg` and `.aa-stepper`), or `data-gap` for filled buttons. Use a tray with `data-single` for small number choices like beats (2 to 7) or note value (4, 8, 16).
- Keep every control in a panel row the same height. Segmented, stepper and tray groups are already built to match a button. The stepper uses the field look, not the gray track, so it never reads as options. In `.aa-row`, box controls fill the control column; add `data-hug` to the row only when a control should keep its own width.
- Put a set of buttons in `.aa-actions` (one 8px gap); `data-align="end"` for a panel or dialog footer.
- Use the color tokens for every color, including `--aa-danger`, `--aa-success`, `--aa-warning`, `--aa-knob`, `--aa-scrim` and the shadows `--aa-shadow-ledge | raise | knob | float | overlay`. Shadows only on what floats or moves (pads, thumbs, menus, the dock, dialogs); controls on the page get a hairline. One level per element, y offset only. Never write a hex in component CSS.
- Touch screens get their own sizes automatically: compact 36, regular 44, roomy 48px, with 16px text. Don't override `--aa-h` for phones, and don't write fixed pixel heights around controls: use `var(--aa-h)` so the layout grows with them. Leave a phone page on regular; use compact only for dense editor panels.
- On phones, use `data-sheet="bottom"` instead of a side sheet, keep every action reachable without hover (tooltips don't show on touch), and let long toolbars scroll sideways (built in) or move extra tools into a menu.
- Every page needs `<meta name="viewport" content="width=device-width, initial-scale=1">`. Test at 390px wide with touch emulation on, not just a narrow desktop window: the touch sizes follow the input, not the width.
- Use `.aa-collapse` sections inside `.aa-panel[data-sections]` for editor panels. Put header actions in `.aa-collapse-actions`.
- Toolbars: ghost icon buttons inside, `.aa-sep` between groups, `.aa-spacer` to push a group to the end. Use `data-docked` for a bar under a canvas, `data-contained data-floating` over content, `data-orientation="vertical"` for a side rail.
- Show 3 or 4 common tools; put the rest in an overflow menu (`.aa-menu-wrap` + `.aa-menu`).
- Use `.aa-group` for a value and its modifier too (color + opacity, zoom out / level / zoom in).
- Use `data-shape="round"` icon buttons and `.aa-panel[data-floating]` for chrome that floats over a stage or canvas.

## Guardrails

`aa-check.mjs` checks your work against these rules. Use it on every page you build with the kit.

- In a project where it is on, it runs by itself after each edit and tells you what to fix. Fix every `fix` line before going on. A `note` is advice: follow it unless there is a reason not to.
- If a project uses the kit but its `.claude/settings.json` doesn't mention `aa-check.mjs`, offer to turn it on. With a yes, run `npx aa-check init` (npm install of `aa-controls`), or in a plain HTML project get the file as the README shows and run `node aa-check.mjs init`.
- Without the hook (an artifact, another tool), run it once before you hand the page over: `node aa-check.mjs page.html`. In an old project use `--changed`, so only your own lines count.
- When a raw value is the point (artwork, a brand color, a canvas), keep it and add a comment on the line: `aa-ignore color: album art`. Don't use it to skip a rule that applies. Don't turn a rule off for a whole project unless the user asks; that goes in `.aa-guardrails.json` as `{ "off": ["spacing"], "ignore": ["src/art/"] }`.
- It can't judge taste. Passing means the page follows the kit, not that it looks right: still look at it.

## Markup

```html
<button class="aa-btn">Reset view</button>
<button class="aa-btn" data-variant="primary">Export PNG</button>
<button class="aa-btn" data-variant="secondary">Duplicate</button>
<button class="aa-btn" data-variant="ghost">Cancel</button>
<button class="aa-btn" data-variant="link">Learn more</button>
<button class="aa-btn" data-variant="destructive">Delete</button>
<button class="aa-btn" data-size="sm">Small</button>   <!-- sm 28, default 32, lg 36 -->

<div class="aa-group" role="group" aria-label="Message">
  <button class="aa-btn">Archive</button><button class="aa-btn">Report</button>
</div>
<div class="aa-group" role="group" aria-label="Export">
  <button class="aa-btn" data-variant="primary">Export</button><span class="aa-group-sep"></span>
  <button class="aa-icon-btn" data-variant="primary" aria-label="More export options">…</button>
</div>

<details class="aa-collapse" open>
  <summary>Fill<span class="aa-collapse-actions"><button class="aa-icon-btn" data-variant="ghost" aria-label="Add fill">…</button></span></summary>
  <div class="aa-collapse-body">…rows…</div>
</details>

<button class="aa-icon-btn" aria-label="Undo"><i data-icon="undo-2" aria-hidden="true"></i></button>
<button class="aa-icon-btn" data-variant="ghost" aria-label="Grid" aria-pressed="true"><i data-icon="grid-3x3" aria-hidden="true"></i></button>
<button class="aa-icon-btn" data-shape="round" aria-label="Settings"><i data-icon="settings" aria-hidden="true"></i></button>

<div class="aa-toolbar" role="toolbar" aria-label="Edit" data-contained>
  <button class="aa-icon-btn" aria-label="Undo">…</button>
  <span class="aa-sep"></span>
  <button class="aa-icon-btn" aria-label="Hand" aria-pressed="true">…</button>
</div>

<div class="aa-seg" role="radiogroup" aria-label="Feel">
  <label><input type="radio" name="feel" checked><span>Straight</span></label>
  <label><input type="radio" name="feel"><span>Triplets</span></label>
</div>

<div class="aa-chips" role="group" aria-label="Presets">  <!-- tint by default; data-variant="check|solid"; data-shape="square" for dense panels -->
  <label class="aa-chip"><input type="checkbox" checked><span>Studio</span></label>
</div>

<label class="aa-check"><input type="checkbox" checked><span class="aa-check-box"></span>Accent beat 1</label>  <!-- square only; data-card for a full-row target -->
<label class="aa-switch"><input type="checkbox" role="switch" checked><span class="aa-switch-track"></span>Enabled</label>

<div class="aa-field"><input class="aa-input" placeholder="Preset name" aria-label="Preset name"></div>
<div class="aa-field aa-search"><i data-icon="search" aria-hidden="true"></i><input class="aa-input" type="search" placeholder="Search takes" aria-label="Search takes" data-aa-filter="takes"><button class="aa-search-clear" type="button" aria-label="Clear search"><i data-icon="x" aria-hidden="true"></i></button></div>
<ul class="aa-rows" id="takes">…</ul><p class="aa-text" data-tone="muted" data-aa-filter-empty hidden>No takes match</p>
<button class="aa-btn aa-search-btn" data-aa-open="cmd"><i data-icon="search" aria-hidden="true"></i><span>Search</span><kbd data-aa-mod="K">⌘K</kbd></button>
<div class="aa-select"><select aria-label="Motion"><option>Turntable</option></select></div>
<div class="aa-stepper"><button aria-label="Fewer beats">−</button><input value="4" aria-label="Beats"><button aria-label="More beats">+</button></div>

<div class="aa-toolbar" role="toolbar" aria-label="Canvas" data-docked>…<span class="aa-spacer"></span>…</div>
<span class="aa-menu-wrap"><button class="aa-icon-btn" data-variant="ghost" aria-label="More" aria-expanded="false">…</button>
  <div class="aa-menu" role="menu" hidden><button role="menuitem">Duplicate</button><hr><button role="menuitem" data-danger>Delete</button></div></span>
<div class="aa-join"><button class="aa-btn" aria-pressed="true">In</button><button class="aa-btn">Out</button></div>

<input type="range" class="aa-slider" id="swing" aria-label="Swing" min="0" max="100" value="40">
<span class="aa-value" data-aa-for="swing" data-aa-unit="%">40%</span>

<div class="aa-panel" data-floating>
  <div class="aa-section">Camera</div>
  <div class="aa-row"><span class="aa-label">Drag mode</span><div class="aa-seg">…</div></div>
</div>
```

## Tokens

All values are CSS custom properties starting `--aa-`.

Colors are named by job:
- Surface (behind): `surface-primary` page, `surface-raised` panels, fields and buttons, `surface-secondary` trays and tracks (plus `-hover`, `-press`), `surface-tertiary`, `surface-accent-soft` selected tint.
- Content (on top): `content-primary` text and icons, `content-secondary` labels, `content-tertiary` placeholders and disabled only, `content-inverse` on a content-primary fill, `content-on-accent` on the accent, `content-accent` for accent-colored text on `surface-accent-soft`.
- Border: `border-primary` hairlines and edges, `border-strong` hover edges, `border-subtle` light dividers inside a panel.
- `accent` for value and on states.

Safe pairs (checked in every palette, light and dark): content-primary on surface-primary, surface-raised or surface-accent-soft; content-secondary on surface-raised or surface-secondary; content-on-accent on accent; content-accent on surface-accent-soft; content-inverse on content-primary. Don't put content-tertiary on anything people need to read. Old names (`--aa-ink`, `--aa-surface`, `--aa-line`, `--aa-fill`, `--aa-bg`) still work as aliases; don't use them in new code.

 Colors use `light-dark()`, so they follow `color-scheme`; force one with `data-aa-theme="light|dark"`. Sizes: controls by density name, `compact` / `regular` / `roomy` (28 / 32 / 36px, or 36 / 44 / 48px on touch), radius 6 / 8 / 12, spacing on a 4px step (8px grid).

## Icons

- Use Lucide only (lucide.dev), drawn by `icons.js`. No other icon sets, no hand-drawn SVGs.
- Markup: `<i data-icon="settings" aria-hidden="true"></i>`. Add `data-icon-fill` only for play, pause and "on" states.
- One line thickness everywhere: the `--aa-icon-stroke` token (1.75). Don't set stroke-width per icon.
- Inside controls the icon takes the control's size; don't size it by hand. On its own, add `class="aa-icon"` (`data-size="sm|lg"`).
- React: `<Icon name="settings" />`, `<Icon name="play" fill />`; pass `label` only when the icon stands alone and means something.
- The icon button carries the `aria-label`; the icon itself stays `aria-hidden`.

## Optional extras

Load `extras.css` after the main file only when a page needs these.

- `.aa-steps`: a slider that snaps to named stops. Use it for token scales like spacing or radius.
- `.aa-pick`: a select with its label inside. Use it in dense panels where a label column wastes space.

## Music (optional)

Load `music.css` after the main file on audio pages, and `aa.js` for knob dragging and fader fills.

- `.aa-knob-wrap > .aa-knob[role=slider]` + `.aa-knob-label` + `.aa-knob-value`. Drag up or down, arrows to nudge, double-click resets to `data-default`.
- `.aa-module`: an effect card. Header holds collapse, title, reset and a switch; body holds knobs. Turning the switch off dims the body.
- `.aa-seq` (one grid, `--steps`): `.aa-seq-count` header, `.aa-seq-label` per row, `.aa-step[aria-pressed]` cells with `data-kind` cymbal (×) or drum (●), `data-level` accent or ghost, `data-beat` on each beat's first step, `.is-now` on the playing column.
- `.aa-pads`: a 4×4 grid of drum pads, `<button class="aa-pad"><span>Kick</span><kbd>1</kbd></button>`. Fire on pointerdown, add `.is-hit` for the flash.
- `.aa-mixer > .aa-strip`: pan knob, `.aa-fader`, `.aa-meter` pair, mute and solo.
- `.aa-meter` (vertical or `data-orientation="horizontal"`): set `--v` from 0 to 1.
- `.aa-time`: time readout in the regular typeface with even-width digits; put the total in `<small>`. No monospace readouts.
- Play and pause are filled icons on a primary `.aa-icon-btn`. Keep every control in a transport bar inside one `data-contained` toolbar so heights match.
- `.aa-wave` + `.aa-wave-bars > i[style=--h]` (hairline bars, 100 or more across) + `.aa-region` with two `.aa-region-handle[data-edge=a|b]`: a trimmable range. `data-a`, `data-b` from 0 to 1, `data-duration` in seconds for the readout (`data-aa-for`).

## Color, theme and more inputs (core)

- `.aa-materials` picks one of many by look: round `.aa-material-dot` previews with `--m` set to any CSS background (or an `<img>` inside). Names are tooltips; add `data-names` to show them under the dots. Sizes `data-size="sm|lg"`. The selected ring uses the accent and never covers the preview.
- `.aa-chip-media` puts a 16px round preview at the start of a chip. Use chips when the name matters more than the look, or the list is long.

- `.aa-swatches` (radio group of `.aa-swatch` with `--c`): accent pickers. `data-shape="square"` for a dense palette.
- `.aa-color-chip` (wraps a native `input type=color`) joined in `.aa-group` with a hex `.aa-field`.
- `.aa-slider[data-hue]`: a hue slider.
- Theme switch: `.aa-seg` with System, Light, Dark (icons optional). Settings pages: `.aa-theme-cards`.
- `.aa-tabs` (`role=tablist`, `aria-selected`): underline tabs. Use `.aa-seg` instead when the tabs sit inside a panel.
- `data-aa-tip="Undo"` + optional `data-aa-tip-kbd="⌘Z"` on any control: tooltip on hover and focus. Give icon buttons one. Never also set `title` (two tooltips). An app with its own tooltips can set `data-aa-tips="off"` on `<html>`.
- `.aa-field.aa-scrub` with a `[data-scrub]` letter: drag sideways to change the number (needs `aa.js`).

## Overlays, feedback and new inputs (core, need aa.js)

- `.aa-xy[role=slider]` + `.aa-xy-dot`: two values in one drag (`data-x`, `data-y`, 0 to 100; `data-x-label`, `data-y-label`). Fires `aa-change` with `{x, y}`.
- `.aa-combo`: custom select. `.aa-combo-btn` (an `.aa-btn`) shows `.aa-combo-value`; `.aa-combo-pop` holds an optional `.aa-combo-search` and `.aa-listbox` of `li[role=option][data-value]` with an icon. Group with `.aa-listbox-label`, end with `.aa-listbox-empty`. Use a native `.aa-select` when there are no icons, groups or search.
- `dialog.aa-dialog` with `.aa-dialog-head`, `.aa-dialog-body`, `.aa-dialog-foot`. Open with `data-aa-open="id"`, close with `data-aa-close`. Primary action last in the footer. Use `data-variant="destructive"` for a delete confirm and name the thing in the title.
- `data-sheet="right"` (or `left`) on the dialog: side sheet for settings that need room. Put `.aa-collapse` sections in `.aa-sections` inside the body so they line up with the header.
- Toast text goes in `.aa-toast-text`.
- `AA.toast('Saved', { action: 'Undo', onAction })` or `data-aa-toast="Saved"` on a button. One short sentence, past tense, no full stop. Offer Undo instead of a confirm dialog when the action can be undone.
- `.aa-pop-wrap > [data-aa-pop] + .aa-popover[hidden]`: a hint or two or three settings. Use a dialog for anything longer. `data-align="end"`, `data-side="top"`.
- `dialog.aa-dialog.aa-cmd[data-aa-hotkey=k]` with `.aa-cmd-search` and a `.aa-listbox`: command palette on ⌘K (Ctrl K away from a Mac). Listen for `aa-command`. Show shortcuts in `<kbd>`. On an option, `data-href` links to a page (`preventDefault()` on `aa-command` to route it yourself) and `data-keywords` adds synonyms. Best matches come first on their own. After changing the options of an open palette call `AA.refreshCommand(dialog)`. One hotkey palette per page.
- Search: use `.aa-search` with `data-aa-filter` to filter a list that is on the page, and the palette to jump anywhere or run actions. Always pair ⌘K with a visible `.aa-search-btn` (on phones, a search icon button). Name what is searched in the placeholder, and always include the no-results line.
- `.aa-progress` (`--p: 40%`, or `data-indeterminate`), `.aa-ring` (`--p: 40`), `.aa-spinner`. Put a spinner inside a button with `aria-busy="true"` and change the label to the running verb ("Exporting").
- `label.aa-drop` wrapping a file input, then `ul.aa-files`: drop or browse; aa.js lists the files.

## Content and patterns (core)

- `.aa-text[data-role]`: display, title, heading, body, small, caption, code. `data-tone="muted"` or `"faint"`. Don't set font sizes by hand.
- `.aa-link` for inline links, `.aa-kbd` for keys.
- `.aa-tag`: status or category, not clickable (`data-variant` outline or solid, `data-dot` live, busy, error). Use a chip when it can be picked.
- `.aa-card` with `.aa-card-head`, `.aa-card-title`, `.aa-card-meta`. `data-interactive` when the whole card opens something. `.aa-cards` for a grid.
- `dl.aa-dl` with `data-span` compact, expanded, equal or stacked: read-only label and value pairs. Use `.aa-row` when the value is a control.
- `fieldset.aa-fieldset` with a legend and `.aa-field-row` (label, `.aa-hint`, field). `data-required` on the label, `.aa-hint[data-tone=error]` for a problem.
- `.aa-affix` as the first or last child of `.aa-field` for a prefix or unit. `.aa-inline-input` to rename in place.
- `ul.aa-rows` for lists: leading checkbox, `.aa-rows-main` (title in b, meta in small), tag, then a ghost menu button.
- `.aa-empty`: icon, heading, one line, one main action.
- Patterns to copy: settings page (field sets, a save bar only when something changed), inspector (tabs over collapsible sections), canvas editor (vertical tool rail, floating panel, zoom group in a corner), item list (search and filter, bulk bar when rows are picked), upload (drop zone, then rows with their own progress).

## Editing, feedback (v0.20)

- `.aa-textarea` for several lines. It grows to 320px. Add `data-count="140"` and a `<span data-aa-count>` in `.aa-field-hint` for a counter (aa.js).
- `.aa-split` with `.aa-split-pane` and a `.aa-resize` separator (tabindex 0, aria-label, aria-valuenow as a percent) between them. `data-dir="column"` stacks them. aa.js drags it and moves it with arrow keys.
- Reorder: `data-aa-sortable` on the list, a `.aa-drag` grip button in each row, labeled "Move" plus the item name. Alt + arrow keys move it from the keyboard. Fires `aa-sort`.
- Context menu: `data-aa-context="id"` on the area, `.aa-menu[data-context]` with that id, `hidden`. Same items as the menu button. Fires `aa-command`.
- `.aa-alert` with `data-tone="info|success|warning|danger"` for messages that stay on the page; toasts for ones that pass. `data-inline` for a line under a field. Use `role="alert"` only for danger.
- `.aa-skeleton` with `data-shape="text|circle|block"`, sized like what loads; set `aria-busy="true"` on the region.
- `.aa-confirm` swaps a destructive button for "Delete 3 takes? Cancel / Delete" in place. Use a dialog only when the step can't be undone and needs more than one line.

## Status and focus tokens

- Status pairs: `--aa-surface-<tone>-soft`, `--aa-content-<tone>`, `--aa-border-<tone>` for info, success, warning, danger. Text on its own soft surface passes 4.5:1.
- Focus: `outline: var(--aa-focus-width) solid var(--aa-focus-color, var(--aa-accent)); outline-offset: var(--aa-focus-offset);`. Never remove it.

## Writing

- Label a button with what it does ("Export", not "OK"). Sentence case, no end period in labels.
- Units after the number: 96 BPM. Errors say what to do: "Trim it and try again".
- aria-label names the action, not the icon: "Delete take", not "Trash".

