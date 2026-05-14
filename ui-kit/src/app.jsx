/* global React, ReactDOM, Sidebar, Header, Dashboard, UsersPage, UserEditor, ToastProvider, TweaksPanel, useTweaks, TweakSection, TweakRadio, MOCK_USERS, MOCK_ACTIVITY, t */
/* ===== App root ===== */

const { useState: us, useEffect: ue } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme":   "light",
  "sidebar": "dark",
  "lang":    "uz"
}/*EDITMODE-END*/;

function App() {
  const [page, setPage]   = us("dashboard");
  const [editing, setEditing] = us(null); // null = create new
  const [users, setUsers] = us(MOCK_USERS);
  const [search, setSearch] = us("");
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply theme + sidebar to <html>
  ue(() => { document.documentElement.setAttribute("data-theme", tweaks.theme); }, [tweaks.theme]);
  ue(() => { document.documentElement.setAttribute("data-sidebar", tweaks.sidebar); }, [tweaks.sidebar]);
  ue(() => { window.__lang = tweaks.lang; }, [tweaks.lang]);

  // Force re-render on language change so t() picks up new strings
  const [, force] = us(0);
  ue(() => { force(x => x + 1); }, [tweaks.lang]);

  const goCreate = () => { setEditing(null); setPage("userEditor"); };
  const goEdit   = (u) => { setEditing(u);   setPage("userEditor"); };
  const goNav    = (id) => { if (id === "userEditor") return; setPage(id); };

  const saveUser = (u) => {
    setUsers(list => {
      const i = list.findIndex(x => x.id === u.id);
      if (i === -1) return [{ ...u, joinedAt: new Date().toISOString(), lastSeen: new Date().toISOString() }, ...list];
      const next = [...list]; next[i] = { ...next[i], ...u }; return next;
    });
    setPage("users");
  };
  const deleteUser     = (u)   => setUsers(list => list.filter(x => x.id !== u.id));
  const bulkDelete = (ids, after) => { setUsers(list => list.filter(x => !ids.includes(x.id))); after && after(); };

  const crumbs = page === "dashboard"
    ? [{ icon: "dashboard", label: t("nav.dashboard") }]
    : page === "users"
    ? [{ label: t("nav.management") }, { icon: "users", label: t("nav.users") }]
    : page === "userEditor"
    ? [
        { label: t("nav.management") },
        { icon: "users", label: t("nav.users") },
        { label: editing ? t("editor.editTitle") : t("editor.newTitle") }
      ]
    : [{ label: t("nav.dashboard") }];

  return (
    <div className="shell">
      <Sidebar
        current={page}
        onNavigate={goNav}
        lang={tweaks.lang}
        counts={{ users: users.length }}
      />
      <main className="shell-main">
        <Header
          crumbs={crumbs}
          theme={tweaks.theme}
          onToggleTheme={() => setTweak("theme", tweaks.theme === "dark" ? "light" : "dark")}
          lang={tweaks.lang}
          onChangeLang={(l) => setTweak("lang", l)}
          search={search}
          onSearch={setSearch}
        />
        <div className="shell-body">
          <div className="shell-body-inner">
            {page === "dashboard" && (
              <Dashboard
                users={users}
                lang={tweaks.lang}
                activity={MOCK_ACTIVITY}
                onNavUsers={() => setPage("users")}
                onCreateUser={goCreate}
              />
            )}
            {page === "users" && (
              <UsersPage
                users={users}
                lang={tweaks.lang}
                externalSearch={search}
                onCreate={goCreate}
                onEdit={goEdit}
                onDelete={deleteUser}
                onBulkDelete={bulkDelete}
              />
            )}
            {page === "userEditor" && (
              <UserEditor
                user={editing}
                lang={tweaks.lang}
                onCancel={() => setPage("users")}
                onSave={saveUser}
              />
            )}
            {(page === "analytics" || page === "products" || page === "orders" || page === "messages" || page === "settings") && (
              <PlaceholderPage page={page} lang={tweaks.lang} />
            )}
          </div>
        </div>
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Appearance">
          <TweakRadio label="Theme" value={tweaks.theme} options={[
            { value: "light", label: t("common.light") },
            { value: "dark",  label: t("common.dark") }
          ]} onChange={v => setTweak("theme", v)} />
          <TweakRadio label="Sidebar" value={tweaks.sidebar} options={[
            { value: "dark",  label: "Dark" },
            { value: "light", label: "Light" }
          ]} onChange={v => setTweak("sidebar", v)} />
          <TweakRadio label="Language" value={tweaks.lang} options={[
            { value: "uz", label: "UZ" },
            { value: "ru", label: "RU" },
            { value: "en", label: "EN" }
          ]} onChange={v => setTweak("lang", v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

function PlaceholderPage({ page, lang }) {
  const label = t("nav." + page);
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{label}</h1>
          <div className="sub">
            {lang === "ru" ? "Эта страница пока пустая — используйте её как шаблон."
            : lang === "en" ? "This page is empty for now — use it as a template."
            : "Bu sahifa hozircha bo‘sh — namuna sifatida foydalaning."}
          </div>
        </div>
      </div>
      <div className="card card-pad" style={{minHeight: 280, display:"flex", alignItems:"center", justifyContent:"center"}}>
        <Empty
          icon="inbox"
          title={lang === "ru" ? "Скоро здесь будет что-то" : lang === "en" ? "Coming soon" : "Tez orada"}
          sub={lang === "ru" ? "Скопируйте структуру со страницы «Пользователи»."
            : lang === "en" ? "Mirror the structure from the Users page."
            : "Foydalanuvchilar sahifasidagi tuzilmadan nusxa oling."}
        />
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ToastProvider><App /></ToastProvider>);
