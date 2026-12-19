# Changelog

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
