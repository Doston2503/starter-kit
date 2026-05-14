/* global React */
/* ===== Reusable UI primitives ===== */

const { useState, useEffect, useRef, useLayoutEffect, useCallback, useMemo, createContext, useContext } = React;

/* ---------- Icon (Lucide-style stroke icons, hand-picked) ---------- */
function Icon({ name, size = 16, stroke = 1.75, className = "" }) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden="true">
      {paths}
    </svg>
  );
}

const ICON_PATHS = {
  // Nav
  "dashboard":  (<><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></>),
  "users":      (<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>),
  "analytics":  (<><path d="M3 3v18h18"/><path d="M7 14l3-3 4 4 6-7"/></>),
  "package":    (<><path d="M16.5 9.4 7.5 4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05"/><path d="M12 22.08V12"/></>),
  "cart":       (<><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></>),
  "mail":       (<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></>),
  "settings":   (<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>),
  // Actions
  "search":     (<><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>),
  "plus":       (<><path d="M12 5v14M5 12h14"/></>),
  "minus":      (<><path d="M5 12h14"/></>),
  "x":          (<><path d="M18 6 6 18M6 6l12 12"/></>),
  "check":      (<><path d="M20 6 9 17l-5-5"/></>),
  "chev-down":  (<><path d="m6 9 6 6 6-6"/></>),
  "chev-up":    (<><path d="m18 15-6-6-6 6"/></>),
  "chev-left":  (<><path d="m15 18-6-6 6-6"/></>),
  "chev-right": (<><path d="m9 18 6-6-6-6"/></>),
  "chevs-up":   (<><path d="m7 17 5-5 5 5M7 11l5-5 5 5"/></>),
  "arrow-up":   (<><path d="M12 19V5M5 12l7-7 7 7"/></>),
  "arrow-down": (<><path d="M12 5v14M5 12l7 7 7-7"/></>),
  "more":       (<><circle cx="12" cy="12" r="1"/><circle cx="5"  cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>),
  "dots-v":     (<><circle cx="12" cy="6" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="18" r="1"/></>),
  "trash":      (<><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/></>),
  "edit":       (<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>),
  "download":   (<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></>),
  "upload":     (<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></>),
  "filter":     (<><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></>),
  "calendar":   (<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>),
  "globe":      (<><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10A15 15 0 0 1 8 12a15 15 0 0 1 4-10z"/></>),
  "bell":       (<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>),
  "sun":        (<><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>),
  "moon":       (<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>),
  "log-out":    (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></>),
  "user":       (<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>),
  "shield":     (<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>),
  "alert-tri":  (<><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></>),
  "info":       (<><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></>),
  "check-circ": (<><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m22 4-10 10-3-3"/></>),
  "inbox":      (<><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></>),
  "trend-up":   (<><path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></>),
  "image":      (<><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></>),
  "send":       (<><path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/></>),
  "key":        (<><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></>)
};

/* ---------- Button ---------- */
function Btn({ variant = "default", size, iconOnly, leading, trailing, children, className = "", ...rest }) {
  const cls = [
    "btn",
    variant !== "default" && variant,
    size === "sm" && "sm",
    size === "lg" && "lg",
    iconOnly && "icon-only",
    className
  ].filter(Boolean).join(" ");
  return (
    <button className={cls} {...rest}>
      {leading && <Icon name={leading} size={size === "sm" ? 14 : 16} />}
      {children}
      {trailing && <Icon name={trailing} size={size === "sm" ? 14 : 16} />}
    </button>
  );
}

/* ---------- Inputs ---------- */
function Field({ label, hint, error, required, children }) {
  return (
    <label className="field">
      {label && <span className="label">{label}{required && <span className="req">*</span>}</span>}
      {children}
      {error ? <span className="err-text">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </label>
  );
}

function Input({ icon, error, ...rest }) {
  if (icon) {
    return (
      <span className="input-wrap">
        <span className="input-icon"><Icon name={icon} /></span>
        <input className={"input with-icon" + (error ? " error" : "")} {...rest} />
      </span>
    );
  }
  return <input className={"input" + (error ? " error" : "")} {...rest} />;
}

function Select({ options, error, ...rest }) {
  return (
    <select className={"select" + (error ? " error" : "")} {...rest}>
      {options.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

function Textarea({ error, ...rest }) {
  return <textarea className={"textarea" + (error ? " error" : "")} {...rest} />;
}

function Check({ label, checked, onChange, name }) {
  return (
    <label className="check">
      <input type="checkbox" checked={!!checked} onChange={e => onChange && onChange(e.target.checked)} name={name} />
      <span className="box"><Icon name="check" size={12} stroke={3} /></span>
      {label && <span>{label}</span>}
    </label>
  );
}

function Radio({ label, checked, onChange, value, name }) {
  return (
    <label className="check radio">
      <input type="radio" name={name} value={value} checked={!!checked} onChange={() => onChange && onChange(value)} />
      <span className="box"></span>
      {label && <span>{label}</span>}
    </label>
  );
}

function Switch({ label, checked, onChange }) {
  return (
    <label className="switch">
      <input type="checkbox" checked={!!checked} onChange={e => onChange && onChange(e.target.checked)} />
      <span className="track"></span>
      {label && <span>{label}</span>}
    </label>
  );
}

/* ---------- Badge / chip ---------- */
function Chip({ tone = "neutral", dot, children, className = "" }) {
  return <span className={`chip ${tone}${dot ? " dot" : ""} ${className}`}>{children}</span>;
}

function StatusChip({ status }) {
  const map = {
    active:    ["success", true],
    pending:   ["warning", true],
    invited:   ["info",    true],
    suspended: ["danger",  true]
  };
  const [tone, dot] = map[status] || ["neutral", true];
  const label = t(`users.status.${status}`);
  return <Chip tone={tone} dot={dot}>{label}</Chip>;
}

/* Expose */
Object.assign(window, {
  Icon, ICON_PATHS, Btn, Field, Input, Select, Textarea, Check, Radio, Switch, Chip, StatusChip,
  useState, useEffect, useRef, useLayoutEffect, useCallback, useMemo, createContext, useContext
});
