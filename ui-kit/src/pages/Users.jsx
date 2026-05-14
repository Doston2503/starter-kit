/* global React, Icon, Btn, Check, Chip, StatusChip, Avatar, Menu, Pagination, Empty, Skel, DateRange, useToast, t */
/* ===== DataTable + Users list page ===== */

function relTime(iso, lang) {
  const d = new Date(iso);
  const diffMin = Math.round((Date.now() - d.getTime()) / 60000);
  const u = lang === "ru"
    ? { now:"только что", min:"мин назад", hr:"ч назад", day:"дн назад" }
    : lang === "en"
    ? { now:"just now", min:"m ago", hr:"h ago", day:"d ago" }
    : { now:"hozir", min:"daq oldin", hr:"soat oldin", day:"kun oldin" };
  if (diffMin < 1) return u.now;
  if (diffMin < 60) return diffMin + " " + u.min;
  const hr = Math.round(diffMin / 60);
  if (hr < 24) return hr + " " + u.hr;
  return Math.round(hr / 24) + " " + u.day;
}

function fmtDate(iso, lang) {
  const d = new Date(iso);
  const months = {
    uz: ["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],
    ru: ["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],
    en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  };
  const m = months[lang || "uz"];
  return `${d.getDate()} ${m[d.getMonth()]} ${d.getFullYear()}`;
}

function UsersPage({ users, lang, onCreate, onEdit, onDelete, onBulkDelete, externalSearch }) {
  const [statusFilter, setStatusFilter] = uS2("all");
  const [roleFilter, setRoleFilter]   = uS2("all");
  const [sortBy, setSortBy]   = uS2({ key: "joinedAt", dir: "desc" });
  const [page, setPage]       = uS2(1);
  const [perPage, setPerPage] = uS2(10);
  const [selected, setSelected] = uS2(new Set());
  const [localSearch, setLocalSearch] = uS2("");
  const [confirmDel, setConfirmDel] = uS2(null);
  const search = externalSearch || localSearch;

  uE2(() => { setPage(1); setSelected(new Set()); }, [statusFilter, roleFilter, search, perPage]);

  const filtered = users.filter(u => {
    if (statusFilter !== "all" && u.status !== statusFilter) return false;
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      const name = (u.firstName + " " + u.lastName).toLowerCase();
      if (!name.includes(s) && !u.email.toLowerCase().includes(s)) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const k = sortBy.key, d = sortBy.dir === "asc" ? 1 : -1;
    if (k === "user") return ((a.firstName + a.lastName).localeCompare(b.firstName + b.lastName)) * d;
    if (k === "role" || k === "status") return a[k].localeCompare(b[k]) * d;
    return (new Date(a[k]).getTime() - new Date(b[k]).getTime()) * d;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageItems  = sorted.slice((page - 1) * perPage, page * perPage);

  const toggle = (id) => setSelected(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => {
    const allOn = pageItems.every(u => selected.has(u.id));
    setSelected(s => {
      const n = new Set(s);
      pageItems.forEach(u => allOn ? n.delete(u.id) : n.add(u.id));
      return n;
    });
  };
  const setSort = (key) => setSortBy(s => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }));

  const statusOpts = [
    { value: "all",       label: t("users.status.all"),       count: users.length },
    { value: "active",    label: t("users.status.active"),    count: users.filter(u=>u.status==="active").length },
    { value: "pending",   label: t("users.status.pending"),   count: users.filter(u=>u.status==="pending").length },
    { value: "invited",   label: t("users.status.invited"),   count: users.filter(u=>u.status==="invited").length },
    { value: "suspended", label: t("users.status.suspended"), count: users.filter(u=>u.status==="suspended").length }
  ];

  const toast = useToast();

  return (
    <div>
      {/* Page header */}
      <div className="page-head">
        <div>
          <h1>{t("users.title")}</h1>
          <div className="sub">{t("users.sub")}</div>
        </div>
        <div className="right">
          <Btn variant="default" leading="download">{t("common.export")}</Btn>
          <Btn variant="primary" leading="plus" onClick={onCreate}>{t("users.new")}</Btn>
        </div>
      </div>

      {/* Tabs by status */}
      <Tabs
        value={statusFilter}
        onChange={setStatusFilter}
        items={statusOpts.map(o => ({ value: o.value, label: o.label, count: o.count }))}
      />

      {/* Toolbar */}
      <div className="toolbar">
        <div style={{position:"relative", minWidth:280, flex: "0 0 320px"}}>
          <Input
            icon="search"
            placeholder={t("users.searchPlaceholder")}
            value={localSearch}
            onChange={e => setLocalSearch(e.target.value)}
          />
        </div>
        <div className="filters">
          <select className="select" style={{width:"auto"}} value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            <option value="all">{t("users.role")}: {t("users.status.all")}</option>
            <option value="admin">{t("users.roles.admin")}</option>
            <option value="manager">{t("users.roles.manager")}</option>
            <option value="editor">{t("users.roles.editor")}</option>
            <option value="viewer">{t("users.roles.viewer")}</option>
          </select>
          <DateRange value={lang === "ru" ? "За 30 дней" : lang === "en" ? "Last 30 days" : "Oxirgi 30 kun"} />
          <Btn size="sm" variant="ghost" leading="filter">{t("common.filters")}</Btn>
        </div>
        <div style={{flex:1}} />
      </div>

      {/* Table */}
      <div className="tbl-wrap">
        {selected.size > 0 && (
          <div className="tbl-bulk">
            <Icon name="check-circ" size={14} />
            <b>{selected.size}</b>
            <span>{t("users.bulk.selected") || t("common.selected")}</span>
            <span className="gap" />
            <button>{t("users.bulk.deactivate")}</button>
            <button>{t("users.bulk.export")}</button>
            <button className="danger-link" onClick={() => onBulkDelete(Array.from(selected), () => setSelected(new Set()))}>
              {t("users.bulk.remove")}
            </button>
          </div>
        )}
        <div style={{overflowX:"auto"}}>
          <table className="tbl">
            <thead>
              <tr>
                <th className="checkbox-col">
                  <Check
                    checked={pageItems.length > 0 && pageItems.every(u => selected.has(u.id))}
                    onChange={toggleAll}
                  />
                </th>
                <SortHead k="user"     sort={sortBy} setSort={setSort} label={t("users.cols.user")} />
                <SortHead k="role"     sort={sortBy} setSort={setSort} label={t("users.cols.role")} />
                <SortHead k="status"   sort={sortBy} setSort={setSort} label={t("users.cols.status")} />
                <SortHead k="joinedAt" sort={sortBy} setSort={setSort} label={t("users.cols.joined")} />
                <SortHead k="lastSeen" sort={sortBy} setSort={setSort} label={t("users.cols.lastSeen")} />
                <th></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr><td colSpan={7}>
                  <Empty
                    icon="users"
                    title={t("users.empty")}
                    sub={t("users.emptySub")}
                    action={<Btn variant="primary" leading="plus" onClick={onCreate}>{t("users.new")}</Btn>}
                  />
                </td></tr>
              ) : pageItems.map(u => (
                <tr key={u.id} className={selected.has(u.id) ? "selected" : ""} onClick={() => onEdit(u)}>
                  <td className="checkbox-col" onClick={e => e.stopPropagation()}>
                    <Check checked={selected.has(u.id)} onChange={() => toggle(u.id)} />
                  </td>
                  <td>
                    <div className="cell-user">
                      <Avatar user={u} size={32} />
                      <div>
                        <b>{u.firstName} {u.lastName}</b>
                        <div className="email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="muted">{t("users.roles." + u.role)}</td>
                  <td><StatusChip status={u.status} /></td>
                  <td className="muted">{fmtDate(u.joinedAt, lang)}</td>
                  <td className="muted">{relTime(u.lastSeen, lang)}</td>
                  <td className="actions" onClick={e => e.stopPropagation()}>
                    <Menu
                      anchor={<Btn size="sm" variant="ghost" iconOnly aria-label="Row actions"><Icon name="dots-v" size={14} /></Btn>}
                      items={[
                        { icon: "edit",  text: t("common.edit"),   onClick: () => onEdit(u) },
                        { icon: "mail",  text: lang === "ru" ? "Отправить email" : lang === "en" ? "Send email" : "Email yuborish" },
                        { icon: "shield",text: lang === "ru" ? "Сбросить пароль" : lang === "en" ? "Reset password" : "Parolni tiklash" },
                        { divider: true },
                        { icon: "trash", text: t("common.delete"), danger: true, onClick: () => setConfirmDel(u) }
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="tbl-foot">
          <div className="row-gap">
            <span>
              {lang === "ru" ? `Показано ${pageItems.length} из ${sorted.length}` :
               lang === "en" ? `Showing ${pageItems.length} of ${sorted.length}` :
               `${sorted.length} dan ${pageItems.length} ta`}
            </span>
            <span className="psize">
              <select value={perPage} onChange={e => setPerPage(Number(e.target.value))}>
                <option>5</option><option>10</option><option>20</option><option>50</option>
              </select>
              {t("common.perPage")}
            </span>
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>

      {/* Delete confirm */}
      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        icon="alert-tri"
        iconTone="danger"
        title={t("users.delete.title")}
        sub={t("users.delete.body")}
        actions={
          <>
            <Btn onClick={() => setConfirmDel(null)}>{t("common.cancel")}</Btn>
            <Btn variant="danger" leading="trash" onClick={() => {
              onDelete(confirmDel);
              toast.success(t("common.deleted"), `${confirmDel.firstName} ${confirmDel.lastName}`);
              setConfirmDel(null);
            }}>{t("common.delete")}</Btn>
          </>
        }
      >
        {confirmDel && (
          <div className="row-gap" style={{padding:"4px 0 0"}}>
            <Avatar user={confirmDel} size={42} />
            <div>
              <b style={{display:"block"}}>{confirmDel.firstName} {confirmDel.lastName}</b>
              <span className="muted">{confirmDel.email}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function SortHead({ k, sort, setSort, label }) {
  const active = sort.key === k;
  return (
    <th className={"sortable" + (active ? " sorted" : "")} onClick={() => setSort(k)}>
      {label}
      <Icon name={active && sort.dir === "asc" ? "arrow-up" : active ? "arrow-down" : "chevs-up"} size={12} className="sort-ic" />
    </th>
  );
}

Object.assign(window, { UsersPage, relTime, fmtDate });
