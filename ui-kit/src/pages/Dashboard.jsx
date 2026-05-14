/* global React, Icon, Btn, Chip, StatusChip, Avatar, Skel, t */
/* ===== Dashboard page ===== */

function Sparkline({ data, w = 96, h = 28, color = "currentColor" }) {
  if (!data || data.length === 0) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const stepX = w / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, h - ((v - min) / range) * (h - 4) - 2]);
  const d = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = d + ` L ${w.toFixed(1)} ${h} L 0 ${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <path d={area} fill={color} opacity={0.12} />
      <path d={d} stroke={color} strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function Kpi({ label, icon, value, delta, deltaDir, vs, spark, sparkColor }) {
  return (
    <div className="kpi">
      <div className="lbl"><span className="ic"><Icon name={icon} size={13} /></span>{label}</div>
      <div className="val">{value}</div>
      {delta != null && (
        <div className={"delta " + (deltaDir === "up" ? "up" : "down")}>
          <Icon name={deltaDir === "up" ? "arrow-up" : "arrow-down"} size={12} />
          {delta} <span className="vs">{vs}</span>
        </div>
      )}
      {spark && <span className="spark" style={{color: sparkColor || "var(--lp-indigo-500)"}}><Sparkline data={spark} /></span>}
    </div>
  );
}

function ActivityRow({ ev, lang }) {
  const labels = {
    create: { uz: "qo‘shdi", ru: "добавил(а)",  en: "added" },
    update: { uz: "yangiladi", ru: "обновил(а)", en: "updated" },
    delete: { uz: "o‘chirdi",  ru: "удалил(а)",  en: "removed" },
    export: { uz: "eksport qildi", ru: "экспортировал(а)", en: "exported" },
    invite: { uz: "taklif qildi",  ru: "пригласил(а)",     en: "invited" },
    login:  { uz: "kirdi",         ru: "вошёл(а)",         en: "signed in" }
  };
  const verb = labels[ev.type][lang] || labels[ev.type].uz;
  const time = lang === "ru" ? "мин назад" : lang === "en" ? "m ago" : "daq oldin";
  const initials = (ev.who.split(" ").map(x => x[0]).join("").slice(0,2)).toUpperCase();
  return (
    <div className="row-gap" style={{padding:"12px 0", borderBottom:"1px solid var(--app-divider)"}}>
      <span className={`avatar-bg-${ev.accent}`} style={{width:32,height:32,borderRadius:"50%",color:"#fff",fontWeight:700,fontSize:11,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{initials}</span>
      <div style={{flex:1, minWidth:0, fontSize:13}}>
        <b style={{fontWeight:600}}>{ev.who}</b>{" "}
        <span className="muted">{verb}</span>{" "}
        {ev.target && <b style={{fontWeight:500}}>{ev.target}</b>}
      </div>
      <span className="muted" style={{fontSize:12, whiteSpace:"nowrap"}}>{ev.minsAgo} {time}</span>
    </div>
  );
}

function Dashboard({ users, lang, activity, onNavUsers, onCreateUser }) {
  const totalUsers = users.length;
  const active = users.filter(u => u.status === "active").length;
  const pending = users.filter(u => u.status === "pending").length;

  // fake sparklines
  const seed = (n) => Array.from({length:14}, (_,i) => Math.sin(i*0.6+n)*4 + n + i*0.4 + Math.random()*1.4);
  const fmt = (n) => n.toLocaleString(lang === "en" ? "en-US" : "ru-RU");

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{t("dashboard.title")}</h1>
          <div className="sub">{t("dashboard.sub")}</div>
        </div>
        <div className="right">
          <Btn variant="default" leading="calendar">
            {lang === "ru" ? "Сегодня" : lang === "en" ? "Today" : "Bugun"}
          </Btn>
          <Btn variant="primary" leading="plus" onClick={onCreateUser}>{t("users.new")}</Btn>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label={t("dashboard.kpi.totalUsers")} icon="users" value={fmt(totalUsers)} delta="+12.4%" deltaDir="up" vs={lang==="ru"?"vs прошлый месяц":lang==="en"?"vs last month":"o‘tgan oy"} spark={seed(8)} />
        <Kpi label={t("dashboard.kpi.activeNow")}  icon="check-circ" value={fmt(active)}    delta="+3.1%"  deltaDir="up" vs={lang==="ru"?"за 24 ч":lang==="en"?"in 24h":"24 soatda"} spark={seed(12)} sparkColor="var(--lp-success)"/>
        <Kpi label={t("dashboard.kpi.revenue")}    icon="trend-up" value={"$" + fmt(48230)} delta="-2.6%"  deltaDir="down" vs={lang==="ru"?"vs прошлый месяц":lang==="en"?"vs last month":"o‘tgan oy"} spark={[5,7,8,6,9,8,11,9,12,10,9,11,10,8]} sparkColor="var(--lp-explorer)" />
        <Kpi label={t("dashboard.kpi.conversion")} icon="analytics" value="4.86%" delta="+0.4pp" deltaDir="up" vs={lang==="ru"?"за неделю":lang==="en"?"this week":"shu hafta"} spark={seed(5)} sparkColor="var(--lp-diplomat)" />
      </div>

      <div style={{display:"grid", gridTemplateColumns:"minmax(0, 1.4fr) 1fr", gap:18}} className="dash-grid">
        {/* Activity feed */}
        <div className="card">
          <div className="card-head">
            <div>
              <h3>{t("dashboard.activity")}</h3>
              <div className="sub">{t("dashboard.activitySub")}</div>
            </div>
            <div className="right">
              <Btn size="sm" variant="ghost" leading="filter">{t("common.filters")}</Btn>
              <Btn size="sm" variant="ghost" trailing="chev-right" onClick={onNavUsers}>
                {t("nav.users")}
              </Btn>
            </div>
          </div>
          <div style={{padding:"4px 20px 16px"}}>
            {activity.map(ev => <ActivityRow key={ev.id} ev={ev} lang={lang} />)}
            <div style={{padding:"14px 0 4px", textAlign:"center"}}>
              <Btn size="sm" variant="ghost">
                {lang === "ru" ? "Показать все" : lang === "en" ? "View all" : "Hammasini ko‘rish"}
              </Btn>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{display:"flex", flexDirection:"column", gap:16}}>
          <div className="card">
            <div className="card-head"><h3>{t("dashboard.systemStatus")}</h3></div>
            <div style={{padding:"14px 20px 18px"}}>
              <StatusRow label="API" tone="success" text={t("dashboard.operational")} />
              <StatusRow label="Database" tone="success" text={t("dashboard.operational")} />
              <StatusRow label="SMS Gateway" tone="warning" text={t("dashboard.degraded")} />
              <StatusRow label="Storage" tone="success" text={t("dashboard.operational")} last />
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3>{t("dashboard.quickActions")}</h3></div>
            <div style={{padding:"14px 16px 18px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:8}}>
              <QuickAction icon="plus" label={t("users.new")} onClick={onCreateUser} />
              <QuickAction icon="upload" label={lang==="ru"?"Импорт":lang==="en"?"Import":"Import qilish"} />
              <QuickAction icon="download" label={t("common.export")} />
              <QuickAction icon="send" label={lang==="ru"?"Рассылка":lang==="en"?"Broadcast":"Xabar yuborish"} />
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3>{lang === "ru" ? "Загрузка (демо)" : lang === "en" ? "Loading (demo)" : "Yuklanyapti (demo)"}</h3></div>
            <div style={{padding:"16px 20px 20px"}}>
              <Skel w="55%" h={14} style={{marginBottom:10}} />
              <Skel w="80%" h={10} style={{marginBottom:14}} />
              <Skel w="100%" h={56} r={10} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .dash-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function StatusRow({ label, tone, text, last }) {
  return (
    <div className="row-gap" style={{padding:"10px 0", borderBottom: last ? "0" : "1px solid var(--app-divider)"}}>
      <span style={{fontSize:13, fontWeight:500}}>{label}</span>
      <span style={{flex:1}} />
      <Chip tone={tone} dot>{text}</Chip>
    </div>
  );
}

function QuickAction({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display:"flex", flexDirection:"column", alignItems:"flex-start", gap:8,
        padding:"14px 12px",
        border:"1px solid var(--app-border)",
        borderRadius:12,
        background:"var(--app-surface-alt)",
        color:"var(--app-fg)",
        textAlign:"left",
        cursor:"pointer",
        transition:"all 120ms"
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--lp-indigo-300)"; e.currentTarget.style.background = "var(--app-hover)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--app-border)"; e.currentTarget.style.background = "var(--app-surface-alt)"; }}
    >
      <span style={{
        width:30, height:30, borderRadius:9,
        background:"var(--lp-indigo-50)", color:"var(--lp-indigo-500)",
        display:"flex", alignItems:"center", justifyContent:"center"
      }}><Icon name={icon} size={16} /></span>
      <span style={{fontWeight:600, fontSize:12.5}}>{label}</span>
    </button>
  );
}

Object.assign(window, { Dashboard });
