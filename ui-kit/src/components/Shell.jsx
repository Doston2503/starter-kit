/* global React, Icon, Btn, Menu, Avatar, t */
/* ===== Shell — Sidebar + Header ===== */

function Sidebar({ current, onNavigate, lang, counts }) {
  const groups = [
    {
      label: t("nav.main"),
      items: [
        { id: "dashboard", icon: "dashboard", label: t("nav.dashboard") },
        { id: "analytics", icon: "analytics", label: t("nav.analytics"), badge: "Soon" }
      ]
    },
    {
      label: t("nav.management"),
      items: [
        { id: "users",    icon: "users",   label: t("nav.users"),    badge: counts.users },
        { id: "products", icon: "package", label: t("nav.products") },
        { id: "orders",   icon: "cart",    label: t("nav.orders"),   badge: 12 }
      ]
    },
    {
      label: t("nav.system"),
      items: [
        { id: "messages", icon: "mail",     label: t("nav.messages"), badge: 3 },
        { id: "settings", icon: "settings", label: t("nav.settings") }
      ]
    }
  ];

  return (
    <aside className="sb">
      <div className="sb-brand">
        <span className="mark">
          <div></div><div></div><div></div><div></div>
        </span>
        <span>LeadPlus</span>
      </div>

      {groups.map(g => (
        <React.Fragment key={g.label}>
          <div className="sb-group-label">{g.label}</div>
          {g.items.map(it => {
            const active = current === it.id || (current === "userEditor" && it.id === "users");
            return (
              <button
                key={it.id}
                className={"sb-item" + (active ? " active" : "")}
                onClick={() => onNavigate(it.id)}
              >
                <Icon name={it.icon} className="icon" size={18} stroke={1.75} />
                <span>{it.label}</span>
                {it.badge != null && <span className="badge">{it.badge}</span>}
              </button>
            );
          })}
        </React.Fragment>
      ))}

      <div className="sb-foot">
        <Avatar user={{firstName:"Admin",lastName:"User",avatarAccent:"brand"}} size={32} />
        <div style={{flex:1, minWidth:0}}>
          <div className="name">Admin User</div>
          <div className="role">admin@leadplus.uz</div>
        </div>
        <Menu
          align="right"
          anchor={<button aria-label="Account"><Icon name="dots-v" size={14} /></button>}
          items={[
            { icon: "user",     text: t("common.profile") },
            { icon: "settings", text: t("common.settings") },
            { divider: true },
            { icon: "log-out",  text: t("common.logout"), danger: true }
          ]}
        />
      </div>
    </aside>
  );
}

function Header({ crumbs, onToggleTheme, theme, lang, onChangeLang, search, onSearch }) {
  const langs = [
    { code: "uz", label: "O‘zbekcha" },
    { code: "ru", label: "Русский" },
    { code: "en", label: "English" }
  ];
  return (
    <header className="hdr">
      <div className="hdr-crumbs" aria-label="Breadcrumb">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <Icon name="chev-right" size={12} className="sep" />}
            <span className={i === crumbs.length - 1 ? "current" : ""}>
              {c.icon && <Icon name={c.icon} size={13} style={{verticalAlign:"middle",marginRight:6}} />}
              {c.label}
            </span>
          </React.Fragment>
        ))}
      </div>

      <div className="hdr-search">
        <span className="icon-search"><Icon name="search" size={15} /></span>
        <input
          placeholder={t("common.search")}
          value={search || ""}
          onChange={e => onSearch && onSearch(e.target.value)}
        />
        <kbd>⌘K</kbd>
      </div>

      <div className="hdr-actions">
        <Menu
          anchor={<Btn variant="ghost" size="sm" iconOnly aria-label="Language" title={t("common.language")}><Icon name="globe" size={16} /></Btn>}
          items={[
            { label: t("common.language") },
            ...langs.map(l => ({
              text: l.label + (lang === l.code ? "  ✓" : ""),
              onClick: () => onChangeLang(l.code)
            }))
          ]}
        />
        <Btn variant="ghost" size="sm" iconOnly onClick={onToggleTheme} aria-label="Theme">
          <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
        </Btn>
        <Menu
          anchor={
            <Btn variant="ghost" size="sm" iconOnly aria-label="Notifications" style={{position:"relative"}}>
              <Icon name="bell" size={16} />
              <span style={{
                position:"absolute", top:6, right:6,
                width:7, height:7, borderRadius:"50%",
                background:"var(--lp-danger)",
                border:"2px solid var(--app-surface)"
              }}/>
            </Btn>
          }
          items={[
            { label: t("nav.messages") },
            { icon: "user",     text: "Madina Karimova qo‘shildi" },
            { icon: "send",     text: "Eksport tayyor" },
            { icon: "alert-tri", text: "API kvota 80%" },
            { divider: true },
            { icon: "inbox", text: "Barchasini ko‘rish" }
          ]}
        />
        <span style={{width:1, height:24, background:"var(--app-border)", margin:"0 4px"}} />
        <Avatar user={{firstName:"A",lastName:"U",avatarAccent:"brand"}} size={30} />
      </div>
    </header>
  );
}

Object.assign(window, { Sidebar, Header });
