/* global React, Icon, Btn */
/* ===== Overlays & feedback: Modal, Dropdown, Toast, Tabs, Pagination, Skeleton, EmptyState, Dropzone, Avatar ===== */

const { useState: uS2, useEffect: uE2, useRef: uR2, useCallback: uC2 } = React;

/* ---------- Avatar ---------- */
function Avatar({ user, size = 30, className = "" }) {
  const name = ((user.firstName || "") + " " + (user.lastName || "")).trim();
  const initials = (
    (user.firstName ? user.firstName[0] : "") +
    (user.lastName  ? user.lastName[0]  : "")
  ).toUpperCase() || "?";
  const accent = user.avatarAccent || "brand";
  return (
    <span className={`avatar-bg-${accent} ${className}`}
      style={{
        width: size, height: size, borderRadius: "50%",
        color: "#fff", fontWeight: 700,
        fontSize: Math.max(10, Math.round(size * 0.36)),
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0
      }}
      aria-label={name}
    >
      {initials}
    </span>
  );
}

/* ---------- Modal ---------- */
function Modal({ open, onClose, icon, iconTone = "brand", title, sub, wide, actions, children }) {
  uE2(() => {
    if (!open) return;
    const h = e => { if (e.key === "Escape") onClose && onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  return (
    <div className={"overlay" + (open ? " open" : "")} onMouseDown={e => { if (e.target === e.currentTarget) onClose && onClose(); }}>
      <div className={"modal" + (wide ? " wide" : "")} role="dialog" aria-modal="true">
        <div className="modal-head">
          {icon && (
            <span className={`ic ${iconTone}`}>
              <Icon name={icon} size={18} />
            </span>
          )}
          <div style={{flex:1, minWidth:0}}>
            <h3>{title}</h3>
            {sub && <p>{sub}</p>}
          </div>
          <button className="close" onClick={onClose} aria-label="Close"><Icon name="x" size={16} /></button>
        </div>
        {children && <div className="modal-body">{children}</div>}
        {actions && <div className="modal-foot">{actions}</div>}
      </div>
    </div>
  );
}

/* ---------- Dropdown menu ---------- */
function Menu({ anchor, items, align = "right" }) {
  const [open, setOpen] = uS2(false);
  const wrapRef = uR2(null);
  uE2(() => {
    if (!open) return;
    const h = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);
  return (
    <span className="menu-anchor" ref={wrapRef}>
      {React.cloneElement(anchor, { onClick: (e) => { e.stopPropagation(); setOpen(o => !o); }})}
      <div className={"menu" + (open ? " open" : "")} style={align === "left" ? {left:0, right:"auto"} : null}>
        {items.map((it, i) => {
          if (it.divider) return <div className="sep" key={"d"+i} />;
          if (it.label) return <div className="label-sm" key={"l"+i}>{it.label}</div>;
          return (
            <button key={i} className={it.danger ? "danger" : ""} onClick={(e) => { e.stopPropagation(); setOpen(false); it.onClick && it.onClick(); }}>
              {it.icon && <Icon name={it.icon} size={15} />}
              <span>{it.text}</span>
            </button>
          );
        })}
      </div>
    </span>
  );
}

/* ---------- Toast ---------- */
const ToastCtx = React.createContext(null);
function ToastProvider({ children }) {
  const [list, setList] = uS2([]);
  const push = uC2((t) => {
    const id = Math.random().toString(36).slice(2);
    setList(L => [...L, { id, ...t }]);
    setTimeout(() => setList(L => L.filter(x => x.id !== id)), t.duration || 3800);
  }, []);
  const dismiss = uC2((id) => setList(L => L.filter(x => x.id !== id)), []);
  const api = React.useMemo(() => ({
    success: (title, msg) => push({ tone: "success", title, msg }),
    error:   (title, msg) => push({ tone: "error",   title, msg }),
    info:    (title, msg) => push({ tone: "info",    title, msg }),
    warning: (title, msg) => push({ tone: "warning", title, msg }),
    push, dismiss
  }), [push, dismiss]);
  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div className="toast-stack">
        {list.map(item => (
          <div key={item.id} className={"toast " + item.tone}>
            <span className="ic">
              <Icon name={
                item.tone === "success" ? "check" :
                item.tone === "error"   ? "alert-tri" :
                item.tone === "warning" ? "alert-tri" : "info"
              } size={14} />
            </span>
            <div style={{flex:1, minWidth:0}}>
              <b>{item.title}</b>
              {item.msg && <div className="msg">{item.msg}</div>}
            </div>
            <button className="x" onClick={() => dismiss(item.id)} aria-label="Dismiss"><Icon name="x" size={14} /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
function useToast() { return React.useContext(ToastCtx); }

/* ---------- Tabs ---------- */
function Tabs({ items, value, onChange }) {
  return (
    <div className="tabs">
      {items.map(it => (
        <button key={it.value} className={value === it.value ? "active" : ""} onClick={() => onChange(it.value)}>
          {it.icon && <Icon name={it.icon} size={14} />}
          <span>{it.label}</span>
          {it.count != null && <span className="cnt">{it.count}</span>}
        </button>
      ))}
    </div>
  );
}

/* ---------- Pagination ---------- */
function Pagination({ page, totalPages, onChange }) {
  // Build a list with ellipses
  const pages = [];
  const win = 1;
  const add = (n) => pages.push(n);
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - win && i <= page + win)) add(i);
    else if (pages[pages.length - 1] !== "…") add("…");
  }
  return (
    <div className="pgn">
      <button onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1} aria-label="Prev"><Icon name="chev-left" size={14} /></button>
      {pages.map((p, i) => p === "…" ? (
        <span key={"e"+i} className="ellipsis">…</span>
      ) : (
        <button key={p} className={p === page ? "active" : ""} onClick={() => onChange(p)}>{p}</button>
      ))}
      <button onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page === totalPages} aria-label="Next"><Icon name="chev-right" size={14} /></button>
    </div>
  );
}

/* ---------- Skeleton ---------- */
function Skel({ w, h = 14, r, style }) {
  return <span className="skel" style={{ width: w, height: h, borderRadius: r, ...style }} />;
}

/* ---------- Empty state ---------- */
function Empty({ icon = "inbox", title, sub, action }) {
  return (
    <div className="empty">
      <span className="ic"><Icon name={icon} size={26} /></span>
      <h4>{title}</h4>
      {sub && <p>{sub}</p>}
      {action}
    </div>
  );
}

/* ---------- Dropzone (file upload) ---------- */
function Dropzone({ onFile, accept = "image/*", title, hint }) {
  const [over, setOver] = uS2(false);
  const [file, setFile] = uS2(null);
  const inp = uR2(null);
  const handle = (f) => { setFile(f); onFile && onFile(f); };
  return (
    <div
      className={"dropzone" + (over ? " over" : "")}
      onDragOver={e => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) handle(f); }}
      onClick={() => inp.current && inp.current.click()}
    >
      <input ref={inp} type="file" accept={accept} style={{display:"none"}}
        onChange={e => { const f = e.target.files[0]; if (f) handle(f); }} />
      <span className="ic"><Icon name={file ? "image" : "upload"} size={20} /></span>
      <b>{file ? file.name : title}</b>
      <div className="hint">
        {file ? `${(file.size/1024).toFixed(1)} KB` : (<>
          <span className="pick">browse</span> {hint}
        </>)}
      </div>
    </div>
  );
}

/* ---------- Faux date range button ---------- */
function DateRange({ value, onClick }) {
  return (
    <button className="daterange" onClick={onClick}>
      <Icon name="calendar" size={14} />
      <span>{value}</span>
      <Icon name="chev-down" size={12} />
    </button>
  );
}

Object.assign(window, {
  Avatar, Modal, Menu, ToastProvider, useToast, Tabs, Pagination, Skel, Empty, Dropzone, DateRange
});
