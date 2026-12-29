// Every guardrail in one place. The checker, the docs page and `--list` all read this.
// title and why are for people, bad and good are code for Claude. The pictures are in examples.js, one per rule.
// level: "must" fails the check. "should" is a nudge: shown, never blocks.
export const rules = [
  // Color
  ['color', 'must', 'Color', 'Always take colors from the kit', 'A gray picked by hand is almost right in light mode, and wrong in dark.', 'color: #6b6b6b', 'color: var(--aa-content-secondary)'],
  ['token', 'must', 'Color', 'Never use a color name the kit doesn\'t have', 'The browser ignores it, so the part shows up with no color at all.', 'var(--aa-text-muted)', 'var(--aa-content-secondary)'],
  ['old-token', 'should', 'Color', 'Use today\'s color names', 'Old names still work, but new ones say what the color is for.', 'var(--aa-ink)', 'var(--aa-content-primary)'],
  // Type
  ['font-size', 'must', 'Type', 'Always take text sizes from the kit', 'In-between sizes make one page look like two products.', 'font-size: 13.5px', 'var(--aa-font-size-md), or class="aa-text" with a data-role'],
  ['font-weight', 'must', 'Type', 'Keep text to two weights', 'Regular to read, medium to lead. More than that and nothing stands out.', 'font-weight: 700', 'font-weight: var(--aa-font-weight-medium)'],
  ['uppercase', 'must', 'Type', 'Never use all caps or spread letters apart', 'Caps are slower to read, and they shout.', 'text-transform: uppercase', 'Plain sentence case'],
  ['sentence-case', 'should', 'Type', 'Write labels like a sentence', 'Only the first word and names get a capital.', 'Export All Takes', 'Export all takes'],
  // Controls
  ['class', 'must', 'Controls', 'Never invent a control the kit doesn\'t have', 'It gets no styling, so the browser\'s plain gray button shows up.', 'class="aa-button"', 'class="aa-btn"'],
  ['variant', 'must', 'Controls', 'Only use button styles that exist', 'A made-up style is ignored, so you get the default button instead.', 'data-variant="tertiary"', 'data-variant="ghost"'],
  ['restyle', 'must', 'Controls', 'Never restyle a control on one page', 'The same button should look the same everywhere.', '.aa-btn { border-radius: 20px }', '.my-panel { --aa-r: 12px }'],
  ['one-primary', 'should', 'Controls', 'Keep one main button in a group', 'When every button is the main one, none is.', 'Two primary buttons side by side', 'One primary, the rest default or ghost'],
  ['switch', 'must', 'Controls', 'Use a switch for on and off', 'A segmented control is for picking between different things.', 'A segmented control reading Off | On', '.aa-switch'],
  ['browser-dialog', 'must', 'Controls', 'Never use the browser\'s own pop-ups', 'They freeze the page and look like someone else\'s app.', 'confirm("Delete?")', '.aa-confirm, .aa-dialog or AA.toast()'],
  // Icons
  ['icon-set', 'must', 'Icons', 'Stick to one icon set', 'Mixed sets have different lines, corners and sizes.', 'import { Gear } from "@phosphor-icons/react"', '<i data-icon="settings"> or <Icon name="settings" />'],
  ['drawn-icon', 'should', 'Icons', 'Don\'t draw icons by hand', 'They come out uneven next to the real ones.', '<button class="aa-btn"><svg>…</svg></button>', '<button class="aa-btn"><i data-icon="share">…'],
  ['emoji', 'must', 'Icons', 'Never use an emoji as an icon', 'They look different on every device and ignore your colors.', '🗑️ Delete', '<i data-icon="trash-2"> Delete'],
  // Everyone can use it
  ['icon-label', 'must', 'For everyone', 'Always name an icon button', 'Without a name, a screen reader only says "button".', '<button class="aa-icon-btn">', '<button class="aa-icon-btn" aria-label="Undo">'],
  ['field-label', 'must', 'For everyone', 'Always label a field', 'The hint disappears once you type. Then nothing says what the field is.', '<input placeholder="Name">', '<input placeholder="Name" aria-label="Preset name">'],
  ['focus-ring', 'must', 'For everyone', 'Never remove the focus ring', 'It shows people on a keyboard where they are.', 'outline: none', 'Keep it, or add a :focus-visible style'],
  ['alt', 'must', 'For everyone', 'Describe every image', 'Otherwise a screen reader reads out the file name.', '<img src="cover.png">', '<img src="cover.png" alt="Album cover">'],
  ['clickable', 'should', 'For everyone', 'Make anything you can click a real button', 'Otherwise the Tab key skips right past it.', '<div onclick="open()">', '<button class="aa-btn">'],
  ['dead-link', 'must', 'For everyone', 'Links must go somewhere', 'A link that does nothing feels broken.', 'href="#"', 'A real address, or a button'],
  ['two-tooltips', 'must', 'For everyone', 'One tooltip per control', 'Two at once cover each other.', 'data-aa-tip="Undo" title="Undo"', 'data-aa-tip="Undo"'],
  // Phones
  ['viewport', 'must', 'Phones', 'Every page fits a phone', 'Without this, phones shrink the whole desktop page.', 'No viewport tag', '<meta name="viewport" content="width=device-width, initial-scale=1">'],
  ['zoom', 'must', 'Phones', 'Never block pinch to zoom', 'Some people need to make things bigger to read them.', 'user-scalable=no', 'Leave it out'],
  ['screen-height', 'should', 'Phones', 'Fill the screen people can see', 'On phones the browser\'s bar covers the bottom of a page that is too tall.', 'height: 100vh', 'height: 100dvh'],
  // Space and motion
  ['spacing', 'should', 'Space and motion', 'Keep spacing in even steps', 'Random gaps look like mistakes. Steps of 4 look planned.', 'gap: 15px', 'gap: var(--aa-space-4)'],
  ['radius', 'should', 'Space and motion', 'Use the kit\'s corners', 'Mixed corners make parts look borrowed from different apps.', 'border-radius: 10px', 'border-radius: var(--aa-radius-md)'],
  ['shadow', 'must', 'Space and motion', 'Use the kit\'s shadows', 'One soft light from above, not a heavy glow.', 'box-shadow: 0 4px 20px rgb(0 0 0 / .3)', 'box-shadow: var(--aa-shadow-float)'],
  ['transition-all', 'must', 'Space and motion', 'Only animate what changes', 'Animating everything makes size, color and text all wobble.', 'transition: all .3s', 'transition: opacity var(--aa-motion-fast) var(--aa-motion-ease)'],
  ['motion', 'should', 'Space and motion', 'Use the kit\'s speeds', 'Slow movement keeps people waiting.', 'transition: opacity .35s', 'transition: opacity var(--aa-motion-base)'],
].map(([id, level, group, title, why, bad, good]) => ({ id, level, group, title, why, bad, good }));

// The groups, in order: icon and one line for the docs page.
export const groups = {
  Color: ['palette', 'The same few colors everywhere, in light and dark.'],
  Type: ['type', 'Clear what to read first.'],
  Controls: ['mouse-pointer-click', 'Every page built from the same parts.'],
  Icons: ['shapes', 'One set, one line thickness.'],
  'For everyone': ['accessibility', 'Works with a keyboard and a screen reader too.'],
  Phones: ['smartphone', 'Fits the hand it is in.'],
  'Space and motion': ['ruler', 'Even gaps, soft shadows, quick moves.'],
};
