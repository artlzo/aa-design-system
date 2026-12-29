import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useId, useRef, useEffect, useState } from "react";
const cx = (...c) => c.filter(Boolean).join(" ");
function Button({ variant, size, className, ...p }) {
  return /* @__PURE__ */ jsx("button", { type: "button", className: cx("aa-btn", className), "data-variant": variant, "data-size": size, ...p });
}
function IconButton({ label, variant, shape, pressed, className, children, ...p }) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      "aria-label": label,
      "data-aa-tip": label,
      className: cx("aa-icon-btn", className),
      "data-variant": variant,
      "data-shape": shape,
      "aria-pressed": pressed,
      ...p,
      children
    }
  );
}
function Toolbar({ label, contained, className, ...p }) {
  return /* @__PURE__ */ jsx("div", { role: "toolbar", "aria-label": label, className: cx("aa-toolbar", className), "data-contained": contained || void 0, ...p });
}
const Separator = () => /* @__PURE__ */ jsx("span", { className: "aa-sep", "aria-hidden": "true" });
function Segmented({ label, options, value, onChange, fill, name }) {
  const auto = useId();
  return /* @__PURE__ */ jsxs("div", { role: "radiogroup", "aria-label": label, className: "aa-seg", "data-fill": fill || void 0, children: [
    options.map((o) => /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("input", { type: "radio", name: name || auto, value: o.value, checked: value === o.value, onChange: () => onChange(o.value) }),
      /* @__PURE__ */ jsxs("span", { children: [
        o.icon,
        o.label
      ] })
    ] }, o.value)),
    /* @__PURE__ */ jsx("i", { className: "aa-seg-tile", "aria-hidden": "true" })
  ] });
}
function Chips({ label, options, value, onChange }) {
  const toggle = (v) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  return /* @__PURE__ */ jsx("div", { role: "group", "aria-label": label, className: "aa-chips", children: options.map((o) => /* @__PURE__ */ jsxs("label", { className: "aa-chip", children: [
    /* @__PURE__ */ jsx("input", { type: "checkbox", checked: value.includes(o.value), onChange: () => toggle(o.value) }),
    /* @__PURE__ */ jsx("span", { children: o.label })
  ] }, o.value)) });
}
function Switch({ label, checked, onChange, disabled }) {
  return /* @__PURE__ */ jsxs("label", { className: "aa-switch", children: [
    /* @__PURE__ */ jsx("input", { type: "checkbox", role: "switch", checked, disabled, onChange: (e) => onChange(e.target.checked) }),
    /* @__PURE__ */ jsx("span", { className: "aa-switch-track" }),
    label
  ] });
}
function Slider({ value, min = 0, max = 100, step = 1, onChange, ...p }) {
  const pct = (value - min) / (max - min || 1) * 100 + "%";
  return /* @__PURE__ */ jsx(
    "input",
    {
      type: "range",
      className: "aa-slider",
      min,
      max,
      step,
      value,
      style: { "--p": pct },
      onChange: (e) => onChange(+e.target.value),
      ...p
    }
  );
}
function TextField({ icon, invalid, className, ...p }) {
  return /* @__PURE__ */ jsxs("div", { className: cx("aa-field", className), "data-invalid": invalid || void 0, children: [
    icon,
    /* @__PURE__ */ jsx("input", { className: "aa-input", ...p })
  ] });
}
function Select({ options, ...p }) {
  return /* @__PURE__ */ jsx("div", { className: "aa-select", children: /* @__PURE__ */ jsx("select", { ...p, children: options.map((o) => /* @__PURE__ */ jsx("option", { value: o.value, children: o.label }, o.value)) }) });
}
function Stepper({ value, min = -Infinity, max = Infinity, step = 1, onChange, label }) {
  const set = (v) => onChange(Math.min(max, Math.max(min, v)));
  return /* @__PURE__ */ jsxs("div", { className: "aa-stepper", children: [
    /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `Fewer ${label}`, onClick: () => set(value - step), children: "\u2212" }),
    /* @__PURE__ */ jsx("input", { "aria-label": label, inputMode: "numeric", value, onChange: (e) => set(+e.target.value || 0) }),
    /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `More ${label}`, onClick: () => set(value + step), children: "+" })
  ] });
}
const Panel = ({ floating, ...p }) => /* @__PURE__ */ jsx("div", { className: "aa-panel", "data-floating": floating || void 0, ...p });
const Row = ({ label, stretch, children }) => /* @__PURE__ */ jsxs("div", { className: "aa-row", "data-stretch": stretch || void 0, children: [
  /* @__PURE__ */ jsx("span", { className: "aa-label", children: label }),
  children
] });
function Steps({ label, options, value, onChange, name }) {
  const auto = useId();
  return /* @__PURE__ */ jsx("div", { role: "radiogroup", "aria-label": label, className: "aa-steps", children: options.map((o) => /* @__PURE__ */ jsxs("label", { children: [
    /* @__PURE__ */ jsx("input", { type: "radio", name: name || auto, checked: value === o, onChange: () => onChange(o) }),
    /* @__PURE__ */ jsx("span", { children: o })
  ] }, o)) });
}
function Materials({ label, items, value, onChange, size, names, name }) {
  const auto = useId();
  return /* @__PURE__ */ jsx("div", { role: "radiogroup", "aria-label": label, className: "aa-materials", "data-size": size, "data-names": names || void 0, children: items.map((m) => {
    const img = /^(https?:|data:|\/|\.)/.test(m.preview);
    return /* @__PURE__ */ jsxs("label", { className: "aa-material", "data-aa-tip": names ? void 0 : m.name, children: [
      /* @__PURE__ */ jsx("input", { type: "radio", name: name || auto, value: m.value, checked: value === m.value, onChange: () => onChange(m.value) }),
      /* @__PURE__ */ jsx("span", { className: "aa-material-dot", style: img ? void 0 : { "--m": m.preview }, children: img && /* @__PURE__ */ jsx("img", { src: m.preview, alt: "" }) }),
      /* @__PURE__ */ jsx("span", { className: "aa-material-name", children: m.name })
    ] }, m.value);
  }) });
}
const Pick = ({ label, options, ...p }) => /* @__PURE__ */ jsxs("label", { className: "aa-pick", children: [
  /* @__PURE__ */ jsx("span", { children: label }),
  /* @__PURE__ */ jsx("select", { "aria-label": label, ...p, children: options.map((o) => /* @__PURE__ */ jsx("option", { children: o }, o)) })
] });
const Join = (p) => /* @__PURE__ */ jsx("div", { className: "aa-join", ...p });
const Spacer = () => /* @__PURE__ */ jsx("span", { className: "aa-spacer" });
const Group = ({ label, vertical, size, look, single, ...p }) => /* @__PURE__ */ jsx(
  "div",
  {
    role: "group",
    "aria-label": label,
    className: "aa-group",
    "data-orientation": vertical ? "vertical" : void 0,
    "data-size": size,
    "data-variant": look === "tray" ? "tray" : void 0,
    "data-gap": look === "gap" ? "" : void 0,
    "data-single": single ? "" : void 0,
    ...p
  }
);
const GroupSeparator = () => /* @__PURE__ */ jsx("span", { className: "aa-group-sep", "aria-hidden": "true" });
const Collapse = ({ title, actions, open = true, children }) => /* @__PURE__ */ jsxs("details", { className: "aa-collapse", open, children: [
  /* @__PURE__ */ jsxs("summary", { children: [
    title,
    actions && /* @__PURE__ */ jsx("span", { className: "aa-collapse-actions", onClick: (e) => e.preventDefault(), children: actions })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "aa-collapse-body", children })
] });
function XYPad({ x = 50, y = 50, xLabel = "X", yLabel = "Y", onChange, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    window.AA?.xy(el, x, y, true);
    const h = (e) => onChange?.(e.detail);
    el.addEventListener("aa-change", h);
    return () => el.removeEventListener("aa-change", h);
  }, [x, y, onChange]);
  return /* @__PURE__ */ jsxs("div", { ref, className: "aa-xy", role: "slider", tabIndex: 0, "aria-label": `${xLabel} and ${yLabel}`, "data-x": x, "data-y": y, "data-x-label": xLabel, "data-y-label": yLabel, ...p, children: [
    /* @__PURE__ */ jsx("span", { className: "aa-xy-dot" }),
    /* @__PURE__ */ jsx("span", { className: "aa-xy-label", "data-axis": "x", children: xLabel }),
    /* @__PURE__ */ jsx("span", { className: "aa-xy-label", "data-axis": "y", children: yLabel })
  ] });
}
function WaveRegion({ peaks, a = 0.2, b = 0.6, duration, onChange, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    window.AA?.init(el.parentElement);
    window.AA?.region(el, a, b, true);
    const h = (e) => onChange?.(e.detail);
    el.addEventListener("aa-change", h);
    return () => el.removeEventListener("aa-change", h);
  }, [a, b, onChange]);
  return /* @__PURE__ */ jsxs("div", { ref, className: "aa-wave", "data-a": a, "data-b": b, "data-duration": duration, ...p, children: [
    /* @__PURE__ */ jsx("div", { className: "aa-wave-bars", children: peaks.map((h, i) => /* @__PURE__ */ jsx("i", { style: { "--h": h } }, i)) }),
    /* @__PURE__ */ jsxs("div", { className: "aa-region", children: [
      /* @__PURE__ */ jsx("span", { className: "aa-region-handle", "data-edge": "a", role: "slider", tabIndex: 0, "aria-label": "Start" }),
      /* @__PURE__ */ jsx("span", { className: "aa-region-handle", "data-edge": "b", role: "slider", tabIndex: 0, "aria-label": "End" })
    ] })
  ] });
}
function Dialog({ open, onClose, title, footer, sheet, children, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return /* @__PURE__ */ jsxs("dialog", { ref, className: "aa-dialog", "data-sheet": sheet, onClose, ...p, children: [
    /* @__PURE__ */ jsxs("header", { className: "aa-dialog-head", children: [
      /* @__PURE__ */ jsx("h2", { children: title }),
      /* @__PURE__ */ jsx("button", { className: "aa-icon-btn", "data-variant": "ghost", "aria-label": "Close", onClick: onClose, children: "\xD7" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "aa-dialog-body", children }),
    footer && /* @__PURE__ */ jsx("footer", { className: "aa-dialog-foot", children: footer })
  ] });
}
const toast = (msg, opt) => window.AA?.toast(msg, opt);
const Popover = ({ trigger, label, align, side, children, buttonProps }) => /* @__PURE__ */ jsxs("span", { className: "aa-pop-wrap", children: [
  /* @__PURE__ */ jsx("button", { className: "aa-btn", "data-aa-pop": true, "aria-expanded": "false", "aria-label": label, ...buttonProps, children: trigger }),
  /* @__PURE__ */ jsx("div", { className: "aa-popover", hidden: true, role: "dialog", "aria-label": label, "data-align": align, "data-side": side, children })
] });
function Combo({ label, options, value, onChange, search, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const h = (e) => onChange?.(e.detail);
    el.addEventListener("aa-change", h);
    return () => el.removeEventListener("aa-change", h);
  }, [onChange]);
  const cur = options.find((o) => o.value === value);
  let last;
  return /* @__PURE__ */ jsxs("div", { ref, className: "aa-combo", ...p, children: [
    /* @__PURE__ */ jsx("button", { className: "aa-btn aa-combo-btn", "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": label, children: /* @__PURE__ */ jsx("span", { className: "aa-combo-value", "data-empty": cur ? void 0 : "", children: cur ? /* @__PURE__ */ jsxs(Fragment, { children: [
      cur.icon,
      cur.label
    ] }) : label }) }),
    /* @__PURE__ */ jsxs("div", { className: "aa-combo-pop", hidden: true, children: [
      search && /* @__PURE__ */ jsx("label", { className: "aa-combo-search", children: /* @__PURE__ */ jsx("input", { placeholder: "Search", "aria-label": "Search" }) }),
      /* @__PURE__ */ jsxs("ul", { className: "aa-listbox", role: "listbox", tabIndex: -1, "aria-label": label, children: [
        options.flatMap((o) => {
          const out = [];
          if (o.group && o.group !== last) {
            last = o.group;
            out.push(/* @__PURE__ */ jsx("li", { className: "aa-listbox-label", role: "presentation", children: o.group }, "g" + o.group));
          }
          out.push(/* @__PURE__ */ jsxs("li", { role: "option", "data-value": o.value, "aria-selected": o.value === value, children: [
            o.icon,
            o.label
          ] }, o.value));
          return out;
        }),
        /* @__PURE__ */ jsx("li", { className: "aa-listbox-empty", hidden: true, children: "No matches" })
      ] })
    ] })
  ] });
}
function CommandPalette({ commands, onRun, placeholder = "Type a command", label = "Commands", empty = "No matches", ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const h = (e) => onRun?.(e.detail, e);
    el.addEventListener("aa-command", h);
    return () => el.removeEventListener("aa-command", h);
  }, [onRun]);
  useEffect(() => {
    window.AA?.refreshCommand(ref.current);
  }, [commands]);
  let last;
  return /* @__PURE__ */ jsxs("dialog", { ref, className: "aa-dialog aa-cmd", "data-aa-hotkey": "k", "aria-label": label, ...p, children: [
    /* @__PURE__ */ jsxs("label", { className: "aa-cmd-search", children: [
      /* @__PURE__ */ jsx("i", { "data-icon": "search", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("input", { placeholder, "aria-label": placeholder })
    ] }),
    /* @__PURE__ */ jsxs("ul", { className: "aa-listbox", role: "listbox", "aria-label": label, children: [
      commands.flatMap((c) => {
        const out = [];
        if (c.group && c.group !== last) {
          last = c.group;
          out.push(/* @__PURE__ */ jsx("li", { className: "aa-listbox-label", role: "presentation", children: c.group }, "g" + c.group));
        }
        out.push(/* @__PURE__ */ jsxs("li", { role: "option", "data-value": c.value, "data-href": c.href, "data-keywords": c.keywords, "aria-selected": "false", children: [
          c.icon,
          c.label,
          c.hint && /* @__PURE__ */ jsx("small", { children: c.hint }),
          c.kbd && /* @__PURE__ */ jsx("kbd", { children: c.kbd })
        ] }, c.value));
        return out;
      }),
      /* @__PURE__ */ jsx("li", { className: "aa-listbox-empty", role: "presentation", hidden: true, children: empty })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "aa-cmd-foot", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("kbd", { children: "\u2191\u2193" }),
        " move"
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("kbd", { children: "Enter" }),
        " select"
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("kbd", { children: "Esc" }),
        " close"
      ] })
    ] })
  ] });
}
function SearchButton({ palette, label = "Search", shortcut = "K", className, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    window.AA?.init(ref.current);
  }, []);
  return /* @__PURE__ */ jsxs("button", { ref, type: "button", className: cx("aa-btn aa-search-btn", className), "data-aa-open": palette, ...p, children: [
    /* @__PURE__ */ jsx("i", { "data-icon": "search", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx("span", { children: label }),
    shortcut && /* @__PURE__ */ jsx("kbd", { "data-aa-mod": shortcut, children: "\u2318" + shortcut })
  ] });
}
function SearchField({ label = "Search", placeholder = label, value, onChange, className, ...p }) {
  return /* @__PURE__ */ jsxs("div", { className: cx("aa-field aa-search", className), children: [
    /* @__PURE__ */ jsx("i", { "data-icon": "search", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx("input", { className: "aa-input", type: "search", placeholder, "aria-label": label, value, onChange: (e) => onChange?.(e.target.value), ...p }),
    /* @__PURE__ */ jsx("button", { type: "button", className: "aa-search-clear", "aria-label": "Clear search", children: /* @__PURE__ */ jsx("i", { "data-icon": "x", "aria-hidden": "true" }) })
  ] });
}
const Progress = ({ value, label, size }) => /* @__PURE__ */ jsx(
  "div",
  {
    className: "aa-progress",
    role: "progressbar",
    "aria-label": label,
    "aria-valuenow": value,
    "data-size": size,
    "data-indeterminate": value == null ? "" : void 0,
    style: value == null ? void 0 : { "--p": value + "%" }
  }
);
const Ring = ({ value, label, size }) => /* @__PURE__ */ jsx("span", { className: "aa-ring", role: "progressbar", "aria-label": label, "aria-valuenow": value, "data-size": size, style: { "--p": value } });
const Spinner = ({ size, label = "Loading" }) => /* @__PURE__ */ jsx("span", { className: "aa-spinner", role: "status", "aria-label": label, "data-size": size });
function DropZone({ onFiles, accept, multiple = true, title = "Drop files", hint, icon }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const h = (e) => onFiles?.(e.detail);
    el.addEventListener("aa-change", h);
    return () => el.removeEventListener("aa-change", h);
  }, [onFiles]);
  return /* @__PURE__ */ jsxs("label", { ref, className: "aa-drop", children: [
    /* @__PURE__ */ jsx("input", { type: "file", accept, multiple }),
    icon,
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("b", { children: title }),
      " or ",
      /* @__PURE__ */ jsx("u", { children: "browse" })
    ] }),
    hint && /* @__PURE__ */ jsx("small", { children: hint })
  ] });
}
const Text = ({ role, tone, as: T = "p", ...p }) => /* @__PURE__ */ jsx(T, { className: "aa-text", "data-role": role, "data-tone": tone, ...p });
const Tag = ({ variant, dot, ...p }) => /* @__PURE__ */ jsx("span", { className: "aa-tag", "data-variant": variant, "data-dot": dot, ...p });
const Card = ({ title, meta, actions, pad, interactive, children, ...p }) => /* @__PURE__ */ jsxs("div", { className: "aa-card", "data-pad": pad, "data-interactive": interactive ? "" : void 0, ...p, children: [
  (title || actions) && /* @__PURE__ */ jsxs("header", { className: "aa-card-head", children: [
    /* @__PURE__ */ jsx("span", { className: "aa-card-title", children: title }),
    actions
  ] }),
  meta && /* @__PURE__ */ jsx("span", { className: "aa-card-meta", children: meta }),
  children
] });
const DataList = ({ items, span = "compact", ...p }) => /* @__PURE__ */ jsx("dl", { className: "aa-dl", "data-span": span, ...p, children: items.map(([k, v]) => /* @__PURE__ */ jsxs("div", { children: [
  /* @__PURE__ */ jsx("dt", { children: k }),
  /* @__PURE__ */ jsx("dd", { children: v })
] }, k)) });
const FieldSet = ({ legend, description, children }) => /* @__PURE__ */ jsxs("fieldset", { className: "aa-fieldset", children: [
  /* @__PURE__ */ jsx("legend", { children: legend }),
  description && /* @__PURE__ */ jsx("p", { children: description }),
  children
] });
const Empty = ({ icon, title, children, actions }) => /* @__PURE__ */ jsxs("div", { className: "aa-empty", children: [
  icon,
  /* @__PURE__ */ jsx("h3", { children: title }),
  /* @__PURE__ */ jsx("p", { children }),
  actions && /* @__PURE__ */ jsx("div", { children: actions })
] });
function Textarea({ label, hint, count, invalid, value = "", onChange, ...p }) {
  return /* @__PURE__ */ jsxs("label", { className: "aa-field-row", children: [
    label && /* @__PURE__ */ jsx("span", { className: "aa-label", children: label }),
    /* @__PURE__ */ jsx("textarea", { className: "aa-textarea", value, onChange: (e) => onChange?.(e.target.value), "data-invalid": invalid || void 0, ...p }),
    (hint || count) && /* @__PURE__ */ jsxs("small", { className: "aa-field-hint", children: [
      /* @__PURE__ */ jsx("span", { children: hint }),
      count && /* @__PURE__ */ jsxs("span", { "data-over": value.length > count || void 0, children: [
        value.length,
        " / ",
        count
      ] })
    ] })
  ] });
}
const Alert = ({ tone, title, icon, actions, onClose, inline, children }) => /* @__PURE__ */ jsxs("div", { className: "aa-alert", "data-tone": tone, "data-inline": inline || void 0, role: tone === "danger" ? "alert" : "status", children: [
  icon,
  /* @__PURE__ */ jsxs("div", { className: "aa-alert-body", children: [
    title && /* @__PURE__ */ jsx("b", { children: title }),
    children && /* @__PURE__ */ jsx("p", { children }),
    actions && /* @__PURE__ */ jsx("div", { className: "aa-alert-actions", children: actions })
  ] }),
  onClose && /* @__PURE__ */ jsx("button", { className: "aa-icon-btn", "data-variant": "ghost", "aria-label": "Dismiss", onClick: onClose, children: "\xD7" })
] });
const Skeleton = ({ shape, style }) => /* @__PURE__ */ jsx("span", { className: "aa-skeleton", "data-shape": shape, style });
function InlineConfirm({ label, question, confirmLabel = label, onConfirm, icon }) {
  const [ask, setAsk] = useState(false);
  return /* @__PURE__ */ jsxs("span", { className: "aa-confirm", onKeyDown: (e) => e.key === "Escape" && setAsk(false), children: [
    !ask && /* @__PURE__ */ jsxs("button", { className: "aa-btn", onClick: () => setAsk(true), children: [
      icon,
      label
    ] }),
    ask && /* @__PURE__ */ jsxs("span", { className: "aa-confirm-ask", children: [
      /* @__PURE__ */ jsx("span", { children: question }),
      /* @__PURE__ */ jsx("button", { className: "aa-btn", "data-variant": "ghost", autoFocus: true, onClick: () => setAsk(false), children: "Cancel" }),
      /* @__PURE__ */ jsx("button", { className: "aa-btn", "data-variant": "destructive", onClick: () => {
        setAsk(false);
        onConfirm?.();
      }, children: confirmLabel })
    ] })
  ] });
}
const Icon = ({ name, fill, size, label, className, ...p }) => /* @__PURE__ */ jsx(
  "i",
  {
    "data-icon": name,
    "data-icon-fill": fill ? "" : void 0,
    className: cx("aa-icon", className),
    "data-size": size,
    role: label ? "img" : void 0,
    "aria-label": label,
    "aria-hidden": label ? void 0 : true,
    ...p
  }
);
export {
  Alert,
  Button,
  Card,
  Chips,
  Collapse,
  Combo,
  CommandPalette,
  DataList,
  Dialog,
  DropZone,
  Empty,
  FieldSet,
  Group,
  GroupSeparator,
  Icon,
  IconButton,
  InlineConfirm,
  Join,
  Materials,
  Panel,
  Pick,
  Popover,
  Progress,
  Ring,
  Row,
  SearchButton,
  SearchField,
  Segmented,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spacer,
  Spinner,
  Stepper,
  Steps,
  Switch,
  Tag,
  Text,
  TextField,
  Textarea,
  Toolbar,
  WaveRegion,
  XYPad,
  toast
};
