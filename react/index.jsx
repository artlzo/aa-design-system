// Thin React wrappers over aa-controls.css. No styling lives here: the CSS file does it all.
// import 'aa-controls/aa-controls.css' once at the app root.
import { useId, useRef, useEffect, useState } from 'react';

const cx = (...c) => c.filter(Boolean).join(' ');

// variant: primary | secondary | ghost | link | destructive (none = outline). size: sm | lg
export function Button({ variant, size, className, ...p }) {
  return <button type="button" className={cx('aa-btn', className)} data-variant={variant} data-size={size} {...p} />;
}

export function IconButton({ label, variant, shape, pressed, className, children, ...p }) {
  return (
    <button type="button" aria-label={label} data-aa-tip={label} className={cx('aa-icon-btn', className)}
      data-variant={variant} data-shape={shape} aria-pressed={pressed} {...p}>{children}</button>
  );
}

export function Toolbar({ label, contained, className, ...p }) {
  return <div role="toolbar" aria-label={label} className={cx('aa-toolbar', className)} data-contained={contained || undefined} {...p} />;
}
export const Separator = () => <span className="aa-sep" aria-hidden="true" />;

// One of a few. options: [{ value, label, icon? }]
export function Segmented({ label, options, value, onChange, fill, name }) {
  const auto = useId();
  return (
    <div role="radiogroup" aria-label={label} className="aa-seg" data-fill={fill || undefined}>
      {options.map(o => (
        <label key={o.value}>
          <input type="radio" name={name || auto} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          <span>{o.icon}{o.label}</span>
        </label>
      ))}
      <i className="aa-seg-tile" aria-hidden="true" />
    </div>
  );
}

// Many of many. value is an array.
export function Chips({ label, options, value, onChange }) {
  const toggle = v => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v]);
  return (
    <div role="group" aria-label={label} className="aa-chips">
      {options.map(o => (
        <label key={o.value} className="aa-chip">
          <input type="checkbox" checked={value.includes(o.value)} onChange={() => toggle(o.value)} />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

// The label stays the same in both states.
export function Switch({ label, checked, onChange, disabled }) {
  return (
    <label className="aa-switch">
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={e => onChange(e.target.checked)} />
      <span className="aa-switch-track" />{label}
    </label>
  );
}

export function Slider({ value, min = 0, max = 100, step = 1, onChange, ...p }) {
  const pct = ((value - min) / (max - min || 1)) * 100 + '%';
  return <input type="range" className="aa-slider" min={min} max={max} step={step} value={value}
    style={{ '--p': pct }} onChange={e => onChange(+e.target.value)} {...p} />;
}

export function TextField({ icon, invalid, className, ...p }) {
  return <div className={cx('aa-field', className)} data-invalid={invalid || undefined}>{icon}<input className="aa-input" {...p} /></div>;
}

export function Select({ options, ...p }) {
  return <div className="aa-select"><select {...p}>{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></div>;
}

export function Stepper({ value, min = -Infinity, max = Infinity, step = 1, onChange, label }) {
  const set = v => onChange(Math.min(max, Math.max(min, v)));
  return (
    <div className="aa-stepper">
      <button type="button" aria-label={`Fewer ${label}`} onClick={() => set(value - step)}>−</button>
      <input aria-label={label} inputMode="numeric" value={value} onChange={e => set(+e.target.value || 0)} />
      <button type="button" aria-label={`More ${label}`} onClick={() => set(value + step)}>+</button>
    </div>
  );
}

export const Panel = ({ floating, ...p }) => <div className="aa-panel" data-floating={floating || undefined} {...p} />;
export const Row = ({ label, stretch, children }) => (
  <div className="aa-row" data-stretch={stretch || undefined}><span className="aa-label">{label}</span>{children}</div>
);

// Optional: needs extras.css. Named stops on a dotted track. options: ['0','XS','S','M']
export function Steps({ label, options, value, onChange, name }) {
  const auto = useId();
  return (
    <div role="radiogroup" aria-label={label} className="aa-steps">
      {options.map(o => (
        <label key={o}><input type="radio" name={name || auto} checked={value === o} onChange={() => onChange(o)} /><span>{o}</span></label>
      ))}
    </div>
  );
}

// Optional: needs extras.css. Label inside the control, value on the right.
// One of many, picked by look. items: [{ value, name, preview }] where preview is any CSS background or an image URL.
export function Materials({ label, items, value, onChange, size, names, name }) {
  const auto = useId();
  return (
    <div role="radiogroup" aria-label={label} className="aa-materials" data-size={size} data-names={names || undefined}>
      {items.map(m => {
        const img = /^(https?:|data:|\/|\.)/.test(m.preview);
        return (
          <label key={m.value} className="aa-material" data-aa-tip={names ? undefined : m.name}>
            <input type="radio" name={name || auto} value={m.value} checked={value === m.value} onChange={() => onChange(m.value)} />
            <span className="aa-material-dot" style={img ? undefined : { '--m': m.preview }}>{img && <img src={m.preview} alt="" />}</span>
            <span className="aa-material-name">{m.name}</span>
          </label>
        );
      })}
    </div>
  );
}

export const Pick = ({ label, options, ...p }) => (
  <label className="aa-pick"><span>{label}</span><select aria-label={label} {...p}>{options.map(o => <option key={o}>{o}</option>)}</select></label>
);

export const Join = p => <div className="aa-join" {...p} />;
export const Spacer = () => <span className="aa-spacer" />;

// Joins related buttons, fields and selects. look: 'outline' (default), 'tray' or 'gap'.
// Use <GroupSeparator /> between filled buttons. single: only one button stays pressed.
export const Group = ({ label, vertical, size, look, single, ...p }) => (
  <div role="group" aria-label={label} className="aa-group" data-orientation={vertical ? 'vertical' : undefined} data-size={size}
    data-variant={look === 'tray' ? 'tray' : undefined} data-gap={look === 'gap' ? '' : undefined} data-single={single ? '' : undefined} {...p} />
);
export const GroupSeparator = () => <span className="aa-group-sep" aria-hidden="true" />;

// Collapsible editor-panel section. actions render on the right of the header.
export const Collapse = ({ title, actions, open = true, children }) => (
  <details className="aa-collapse" open={open}>
    <summary>{title}{actions && <span className="aa-collapse-actions" onClick={e => e.preventDefault()}>{actions}</span>}</summary>
    <div className="aa-collapse-body">{children}</div>
  </details>
);

// ---------- v0.10: these lean on aa.js for drag, keyboard and filtering. Load it once in the app. ----------

// Two values in one drag. onChange gets { x, y }, 0 to 100.
export function XYPad({ x = 50, y = 50, xLabel = 'X', yLabel = 'Y', onChange, ...p }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; window.AA?.xy(el, x, y, true); const h = e => onChange?.(e.detail); el.addEventListener('aa-change', h); return () => el.removeEventListener('aa-change', h); }, [x, y, onChange]);
  return (
    <div ref={ref} className="aa-xy" role="slider" tabIndex={0} aria-label={`${xLabel} and ${yLabel}`} data-x={x} data-y={y} data-x-label={xLabel} data-y-label={yLabel} {...p}>
      <span className="aa-xy-dot" /><span className="aa-xy-label" data-axis="x">{xLabel}</span><span className="aa-xy-label" data-axis="y">{yLabel}</span>
    </div>
  );
}

// Waveform with a selectable range. peaks are 0 to 1. onChange gets { a, b }, 0 to 1. Needs music.css.
export function WaveRegion({ peaks, a = 0.2, b = 0.6, duration, onChange, ...p }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; window.AA?.init(el.parentElement); window.AA?.region(el, a, b, true); const h = e => onChange?.(e.detail); el.addEventListener('aa-change', h); return () => el.removeEventListener('aa-change', h); }, [a, b, onChange]);
  return (
    <div ref={ref} className="aa-wave" data-a={a} data-b={b} data-duration={duration} {...p}>
      <div className="aa-wave-bars">{peaks.map((h, i) => <i key={i} style={{ '--h': h }} />)}</div>
      <div className="aa-region">
        <span className="aa-region-handle" data-edge="a" role="slider" tabIndex={0} aria-label="Start" />
        <span className="aa-region-handle" data-edge="b" role="slider" tabIndex={0} aria-label="End" />
      </div>
    </div>
  );
}

// Modal dialog, or a side sheet with sheet="right" | "left". Controlled by open.
export function Dialog({ open, onClose, title, footer, sheet, children, ...p }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={ref} className="aa-dialog" data-sheet={sheet} onClose={onClose} {...p}>
      <header className="aa-dialog-head"><h2>{title}</h2><button className="aa-icon-btn" data-variant="ghost" aria-label="Close" onClick={onClose}>×</button></header>
      <div className="aa-dialog-body">{children}</div>
      {footer && <footer className="aa-dialog-foot">{footer}</footer>}
    </dialog>
  );
}

// toast('Saved', { action: 'Undo', onAction }) — a thin call into aa.js.
export const toast = (msg, opt) => window.AA?.toast(msg, opt);

// Anchored popover. trigger is the button content; aa.js opens and closes it.
export const Popover = ({ trigger, label, align, side, children, buttonProps }) => (
  <span className="aa-pop-wrap">
    <button className="aa-btn" data-aa-pop aria-expanded="false" aria-label={label} {...buttonProps}>{trigger}</button>
    <div className="aa-popover" hidden role="dialog" aria-label={label} data-align={align} data-side={side}>{children}</div>
  </span>
);

// Custom select. options: [{ value, label, icon?, group? }]. search adds a filter field.
export function Combo({ label, options, value, onChange, search, ...p }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; const h = e => onChange?.(e.detail); el.addEventListener('aa-change', h); return () => el.removeEventListener('aa-change', h); }, [onChange]);
  const cur = options.find(o => o.value === value);
  let last;
  return (
    <div ref={ref} className="aa-combo" {...p}>
      <button className="aa-btn aa-combo-btn" aria-haspopup="listbox" aria-expanded="false" aria-label={label}>
        <span className="aa-combo-value" data-empty={cur ? undefined : ''}>{cur ? <>{cur.icon}{cur.label}</> : label}</span>
      </button>
      <div className="aa-combo-pop" hidden>
        {search && <label className="aa-combo-search"><input placeholder="Search" aria-label="Search" /></label>}
        <ul className="aa-listbox" role="listbox" tabIndex={-1} aria-label={label}>
          {options.flatMap(o => {
            const out = [];
            if (o.group && o.group !== last) { last = o.group; out.push(<li key={'g' + o.group} className="aa-listbox-label" role="presentation">{o.group}</li>); }
            out.push(<li key={o.value} role="option" data-value={o.value} aria-selected={o.value === value}>{o.icon}{o.label}</li>);
            return out;
          })}
          <li className="aa-listbox-empty" hidden>No matches</li>
        </ul>
      </div>
    </div>
  );
}

// Command palette. ⌘K (Ctrl K on Windows) opens it, or a SearchButton with the same id.
// commands: [{ value, label, icon?, group?, kbd?, keywords?, hint?, href? }], options of one group next to each other.
// onRun(value, event) gets the picked value. With href it also goes to that page; call event.preventDefault() to use your router.
export function CommandPalette({ commands, onRun, placeholder = 'Type a command', label = 'Commands', empty = 'No matches', ...p }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; const h = e => onRun?.(e.detail, e); el.addEventListener('aa-command', h); return () => el.removeEventListener('aa-command', h); }, [onRun]);
  useEffect(() => { window.AA?.refreshCommand(ref.current); }, [commands]);
  let last;
  return (
    <dialog ref={ref} className="aa-dialog aa-cmd" data-aa-hotkey="k" aria-label={label} {...p}>
      <label className="aa-cmd-search"><i data-icon="search" aria-hidden="true" /><input placeholder={placeholder} aria-label={placeholder} /></label>
      <ul className="aa-listbox" role="listbox" aria-label={label}>
        {commands.flatMap(c => {
          const out = [];
          if (c.group && c.group !== last) { last = c.group; out.push(<li key={'g' + c.group} className="aa-listbox-label" role="presentation">{c.group}</li>); }
          out.push(<li key={c.value} role="option" data-value={c.value} data-href={c.href} data-keywords={c.keywords} aria-selected="false">{c.icon}{c.label}{c.hint && <small>{c.hint}</small>}{c.kbd && <kbd>{c.kbd}</kbd>}</li>);
          return out;
        })}
        <li className="aa-listbox-empty" role="presentation" hidden>{empty}</li>
      </ul>
      <div className="aa-cmd-foot"><span><kbd>↑↓</kbd> move</span><span><kbd>Enter</kbd> select</span><span><kbd>Esc</kbd> close</span></div>
    </dialog>
  );
}

// Looks like a search field and opens the palette whose id is given in palette.
export function SearchButton({ palette, label = 'Search', shortcut = 'K', className, ...p }) {
  const ref = useRef(null);
  useEffect(() => { window.AA?.init(ref.current); }, []);
  return (
    <button ref={ref} type="button" className={cx('aa-btn aa-search-btn', className)} data-aa-open={palette} {...p}>
      <i data-icon="search" aria-hidden="true" /><span>{label}</span>{shortcut && <kbd data-aa-mod={shortcut}>{'⌘' + shortcut}</kbd>}
    </button>
  );
}

// Search field with a clear button; Esc clears too. onChange gets the text. Filter your own list with it.
export function SearchField({ label = 'Search', placeholder = label, value, onChange, className, ...p }) {
  return (
    <div className={cx('aa-field aa-search', className)}>
      <i data-icon="search" aria-hidden="true" />
      <input className="aa-input" type="search" placeholder={placeholder} aria-label={label} value={value} onChange={e => onChange?.(e.target.value)} {...p} />
      <button type="button" className="aa-search-clear" aria-label="Clear search"><i data-icon="x" aria-hidden="true" /></button>
    </div>
  );
}

export const Progress = ({ value, label, size }) => (
  <div className="aa-progress" role="progressbar" aria-label={label} aria-valuenow={value} data-size={size}
    data-indeterminate={value == null ? '' : undefined} style={value == null ? undefined : { '--p': value + '%' }} />
);
export const Ring = ({ value, label, size }) => <span className="aa-ring" role="progressbar" aria-label={label} aria-valuenow={value} data-size={size} style={{ '--p': value }} />;
export const Spinner = ({ size, label = 'Loading' }) => <span className="aa-spinner" role="status" aria-label={label} data-size={size} />;

// Drop zone. onFiles gets the FileList from a drop or the picker.
export function DropZone({ onFiles, accept, multiple = true, title = 'Drop files', hint, icon }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; const h = e => onFiles?.(e.detail); el.addEventListener('aa-change', h); return () => el.removeEventListener('aa-change', h); }, [onFiles]);
  return (
    <label ref={ref} className="aa-drop">
      <input type="file" accept={accept} multiple={multiple} />{icon}
      <span><b>{title}</b> or <u>browse</u></span>{hint && <small>{hint}</small>}
    </label>
  );
}

// ---------- v0.11 content pieces ----------
export const Text = ({ role, tone, as: T = 'p', ...p }) => <T className="aa-text" data-role={role} data-tone={tone} {...p} />;
export const Tag = ({ variant, dot, ...p }) => <span className="aa-tag" data-variant={variant} data-dot={dot} {...p} />;
export const Card = ({ title, meta, actions, pad, interactive, children, ...p }) => (
  <div className="aa-card" data-pad={pad} data-interactive={interactive ? '' : undefined} {...p}>
    {(title || actions) && <header className="aa-card-head"><span className="aa-card-title">{title}</span>{actions}</header>}
    {meta && <span className="aa-card-meta">{meta}</span>}
    {children}
  </div>
);
export const DataList = ({ items, span = 'compact', ...p }) => (
  <dl className="aa-dl" data-span={span} {...p}>{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);
export const FieldSet = ({ legend, description, children }) => (
  <fieldset className="aa-fieldset"><legend>{legend}</legend>{description && <p>{description}</p>}{children}</fieldset>
);
export const Empty = ({ icon, title, children, actions }) => (
  <div className="aa-empty">{icon}<h3>{title}</h3><p>{children}</p>{actions && <div>{actions}</div>}</div>
);

// Several lines of text. count shows a counter against a limit.
export function Textarea({ label, hint, count, invalid, value = '', onChange, ...p }) {
  return (
    <label className="aa-field-row">
      {label && <span className="aa-label">{label}</span>}
      <textarea className="aa-textarea" value={value} onChange={e => onChange?.(e.target.value)} data-invalid={invalid || undefined} {...p} />
      {(hint || count) && <small className="aa-field-hint"><span>{hint}</span>{count && <span data-over={value.length > count || undefined}>{value.length} / {count}</span>}</small>}
    </label>
  );
}

// A message that stays until it no longer applies. tone: info, success, warning, danger.
export const Alert = ({ tone, title, icon, actions, onClose, inline, children }) => (
  <div className="aa-alert" data-tone={tone} data-inline={inline || undefined} role={tone === 'danger' ? 'alert' : 'status'}>
    {icon}
    <div className="aa-alert-body">{title && <b>{title}</b>}{children && <p>{children}</p>}{actions && <div className="aa-alert-actions">{actions}</div>}</div>
    {onClose && <button className="aa-icon-btn" data-variant="ghost" aria-label="Dismiss" onClick={onClose}>×</button>}
  </div>
);

export const Skeleton = ({ shape, style }) => <span className="aa-skeleton" data-shape={shape} style={style} />;

// Asks before a destructive step, in place of the button.
export function InlineConfirm({ label, question, confirmLabel = label, onConfirm, icon }) {
  const [ask, setAsk] = useState(false);
  return (
    <span className="aa-confirm" onKeyDown={e => e.key === 'Escape' && setAsk(false)}>
      {!ask && <button className="aa-btn" onClick={() => setAsk(true)}>{icon}{label}</button>}
      {ask && <span className="aa-confirm-ask"><span>{question}</span>
        <button className="aa-btn" data-variant="ghost" autoFocus onClick={() => setAsk(false)}>Cancel</button>
        <button className="aa-btn" data-variant="destructive" onClick={() => { setAsk(false); onConfirm?.(); }}>{confirmLabel}</button></span>}
    </span>
  );
}

// Resize handle, drag to reorder and context menus use plain markup with aa.js; see SKILL.md.


// Lucide icon, drawn by icons.js. name is Lucide's name, e.g. "settings" (browse at lucide.dev).
// fill only for play, pause and "on" states. label makes it announced; without one it's decorative.
export const Icon = ({ name, fill, size, label, className, ...p }) => (
  <i data-icon={name} data-icon-fill={fill ? '' : undefined} className={cx('aa-icon', className)} data-size={size}
    role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} {...p} />
);
