// Every guardrail in one place. The checker, the docs page and `--list` all read this.
// level: "must" fails the check. "should" is a nudge: shown, never blocks.
export const rules = [
  // Color
  ['color', 'must', 'Color', 'Always take colors from the tokens.', 'color: #6b6b6b', 'color: var(--aa-content-secondary)'],
  ['token', 'must', 'Color', 'Never use a token the kit doesn\'t have.', 'var(--aa-text-muted)', 'var(--aa-content-secondary)'],
  ['old-token', 'should', 'Color', 'Use the current token names, not the old ones.', 'var(--aa-ink)', 'var(--aa-content-primary)'],
  // Type
  ['font-size', 'must', 'Type', 'Always take text sizes from the kit.', 'font-size: 13.5px', 'var(--aa-font-size-md), or class="aa-text" with a data-role'],
  ['font-weight', 'must', 'Type', 'Use two weights only: regular and medium. Titles bring their own.', 'font-weight: 700', 'font-weight: var(--aa-font-weight-medium)'],
  ['uppercase', 'must', 'Type', 'Never set text in uppercase or space the letters out.', 'text-transform: uppercase', 'Plain sentence case'],
  ['sentence-case', 'should', 'Type', 'Write labels in sentence case.', 'Export All Takes', 'Export all takes'],
  // Controls
  ['class', 'must', 'Controls', 'Never invent a class that looks like the kit\'s.', 'class="aa-button"', 'class="aa-btn"'],
  ['variant', 'must', 'Controls', 'Only use button styles and sizes that exist.', 'data-variant="tertiary"', 'data-variant="ghost"'],
  ['restyle', 'must', 'Controls', 'Never restyle a control on one page. Change a token instead.', '.aa-btn { border-radius: 20px }', '.my-panel { --aa-r: 12px }'],
  ['one-primary', 'should', 'Controls', 'Keep one primary button per group of actions.', 'Two primary buttons side by side', 'One primary, the rest default or ghost'],
  ['switch', 'must', 'Controls', 'Use a switch for on and off, not a segmented control.', 'A segmented control reading Off | On', '.aa-switch'],
  ['browser-dialog', 'must', 'Controls', 'Never use the browser\'s own pop-ups.', 'confirm("Delete?")', '.aa-confirm, .aa-dialog or AA.toast()'],
  // Icons
  ['icon-set', 'must', 'Icons', 'Use one icon set: the kit\'s Lucide icons.', 'import { Gear } from "@phosphor-icons/react"', '<i data-icon="settings"> or <Icon name="settings" />'],
  ['drawn-icon', 'should', 'Icons', 'Don\'t draw icons by hand inside a button.', '<button class="aa-btn"><svg>…</svg></button>', '<button class="aa-btn"><i data-icon="share">…'],
  ['emoji', 'must', 'Icons', 'Never use an emoji as an icon.', '🗑️ Delete', '<i data-icon="trash-2"> Delete'],
  // Everyone can use it
  ['icon-label', 'must', 'Access', 'Give every icon button a name.', '<button class="aa-icon-btn">', '<button class="aa-icon-btn" aria-label="Undo">'],
  ['field-label', 'must', 'Access', 'Give every field a label.', '<input placeholder="Name">', '<input placeholder="Name" aria-label="Preset name">'],
  ['focus-ring', 'must', 'Access', 'Never remove the focus ring without another way to see focus.', 'outline: none', 'Keep it, or add a :focus-visible style'],
  ['alt', 'must', 'Access', 'Describe every image, or mark it as decoration.', '<img src="cover.png">', '<img src="cover.png" alt="Album cover">'],
  ['clickable', 'should', 'Access', 'Use a real button or link for anything you can click.', '<div onclick="open()">', '<button class="aa-btn">'],
  ['dead-link', 'must', 'Access', 'Links must go somewhere.', 'href="#"', 'A real address, or a button'],
  ['two-tooltips', 'must', 'Access', 'One tooltip per control.', 'data-aa-tip="Undo" title="Undo"', 'data-aa-tip="Undo"'],
  // Phones
  ['viewport', 'must', 'Phones', 'Every page fits a phone screen.', 'No viewport tag', '<meta name="viewport" content="width=device-width, initial-scale=1">'],
  ['zoom', 'must', 'Phones', 'Never block pinch to zoom.', 'user-scalable=no', 'Leave it out'],
  ['screen-height', 'should', 'Phones', 'Fill the visible screen, not the screen behind the browser bars.', 'height: 100vh', 'height: 100dvh'],
  // Space and motion
  ['spacing', 'should', 'Space and motion', 'Keep spacing on the 4px step.', 'gap: 15px', 'gap: var(--aa-space-4)'],
  ['radius', 'should', 'Space and motion', 'Take corners from the tokens.', 'border-radius: 10px', 'border-radius: var(--aa-radius-md)'],
  ['shadow', 'must', 'Space and motion', 'Take shadows from the tokens.', 'box-shadow: 0 4px 20px rgb(0 0 0 / .3)', 'box-shadow: var(--aa-shadow-float)'],
  ['transition-all', 'must', 'Space and motion', 'Never animate everything at once.', 'transition: all .3s', 'transition: opacity var(--aa-motion-fast) var(--aa-motion-ease)'],
  ['motion', 'should', 'Space and motion', 'Take speeds from the tokens.', 'transition: opacity .35s', 'transition: opacity var(--aa-motion-base)'],
].map(([id, level, group, title, bad, good]) => ({ id, level, group, title, bad, good }));
