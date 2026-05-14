/* global React, Icon, Btn, Field, Input, Select, Textarea, Check, Radio, Switch, Avatar, Dropzone, useToast, Tabs, t */
/* ===== Create/Edit User page ===== */

function UserEditor({ user, onCancel, onSave, lang }) {
  const isEdit = !!user;
  const empty = {
    firstName: "", lastName: "", email: "", phone: "",
    role: "viewer", department: "Engineering", status: "active",
    bio: "", sendInvite: true, twoFA: false, notifications: true,
    avatarAccent: "brand"
  };
  const [form, setForm] = uS2(isEdit ? { ...empty, ...user } : empty);
  const [errors, setErrors] = uS2({});
  const [tab, setTab] = uS2("profile");
  const [saving, setSaving] = uS2(false);
  const toast = useToast();
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = lang==="ru"?"Обязательное поле":lang==="en"?"Required":"Majburiy";
    if (!form.lastName.trim())  e.lastName  = lang==="ru"?"Обязательное поле":lang==="en"?"Required":"Majburiy";
    if (!form.email.trim()) e.email = lang==="ru"?"Обязательное поле":lang==="en"?"Required":"Majburiy";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = lang==="ru"?"Неверный email":lang==="en"?"Invalid email":"Email noto‘g‘ri";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) { setTab("profile"); return; }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSave({ ...form, id: form.id || Date.now() });
      toast.success(isEdit ? t("common.updated") : t("common.created"), `${form.firstName} ${form.lastName}`);
    }, 700);
  };

  const opts = (arr) => arr.map(v => ({ value: v, label: t("users.roles." + v) }));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{isEdit ? t("editor.editTitle") : t("editor.newTitle")}</h1>
          <div className="sub">{t("editor.sub")}</div>
        </div>
        <div className="right">
          <Btn onClick={onCancel}>{t("common.cancel")}</Btn>
          <Btn variant="primary" leading="check" onClick={submit} disabled={saving}>
            {saving ? t("editor.saving") : t("common.save")}
          </Btn>
        </div>
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "profile", icon: "user",     label: t("editor.sections.profile") },
          { value: "access",  icon: "shield",   label: t("editor.sections.access") },
          { value: "prefs",   icon: "settings", label: t("editor.sections.prefs") }
        ]}
      />

      <div className="editor-grid">
        {tab === "profile" && (
          <div className="card">
            <div className="card-head"><h3>{t("editor.sections.profile")}</h3></div>
            <div className="card-pad col-gap" style={{gap:18}}>
              <div className="field-row">
                <Field label={t("editor.fields.firstName")} required error={errors.firstName}>
                  <Input value={form.firstName} onChange={e => set("firstName", e.target.value)}
                    placeholder={t("editor.placeholders.firstName")} error={!!errors.firstName} />
                </Field>
                <Field label={t("editor.fields.lastName")} required error={errors.lastName}>
                  <Input value={form.lastName} onChange={e => set("lastName", e.target.value)}
                    placeholder={t("editor.placeholders.lastName")} error={!!errors.lastName} />
                </Field>
              </div>

              <Field label={t("editor.fields.email")} required hint={t("editor.hint.email")} error={errors.email}>
                <Input icon="mail" type="email" value={form.email} onChange={e => set("email", e.target.value)}
                  placeholder={t("editor.placeholders.email")} error={!!errors.email} />
              </Field>

              <div className="field-row">
                <Field label={t("editor.fields.phone")}>
                  <Input value={form.phone} onChange={e => set("phone", e.target.value)}
                    placeholder={t("editor.placeholders.phone")} />
                </Field>
                <Field label={t("editor.fields.department")}>
                  <Select
                    value={form.department}
                    onChange={e => set("department", e.target.value)}
                    options={["Engineering","Marketing","Sales","Finance","Operations","Support","HR","Product"].map(v => ({value:v,label:v}))}
                  />
                </Field>
              </div>

              <Field label={t("editor.fields.bio")}>
                <Textarea value={form.bio} onChange={e => set("bio", e.target.value)}
                  placeholder={t("editor.placeholders.bio")} rows={3} />
              </Field>
            </div>
          </div>
        )}

        {tab === "access" && (
          <div className="card">
            <div className="card-head"><h3>{t("editor.sections.access")}</h3></div>
            <div className="card-pad col-gap" style={{gap:18}}>
              <Field label={t("editor.fields.role")}>
                <div className="row-gap" style={{flexWrap:"wrap", gap:14}}>
                  {["admin","manager","editor","viewer"].map(r => (
                    <Radio
                      key={r}
                      name="role"
                      value={r}
                      checked={form.role === r}
                      onChange={(v) => set("role", v)}
                      label={t("users.roles." + r)}
                    />
                  ))}
                </div>
              </Field>

              <Field label={t("editor.fields.status")}>
                <Select
                  value={form.status}
                  onChange={e => set("status", e.target.value)}
                  options={["active","pending","invited","suspended"].map(v => ({value:v, label:t("users.status." + v)}))}
                />
              </Field>

              <div style={{height:1, background:"var(--app-divider)", margin:"4px 0"}} />

              <Switch
                checked={form.twoFA}
                onChange={v => set("twoFA", v)}
                label={t("editor.fields.twoFA")}
              />
              <Switch
                checked={form.sendInvite}
                onChange={v => set("sendInvite", v)}
                label={t("editor.fields.sendInvite")}
              />
            </div>
          </div>
        )}

        {tab === "prefs" && (
          <div className="card">
            <div className="card-head"><h3>{t("editor.sections.prefs")}</h3></div>
            <div className="card-pad col-gap" style={{gap:14}}>
              <Switch checked={form.notifications} onChange={v => set("notifications", v)} label={t("editor.fields.notifications")} />
              <Check checked={true} label={lang==="ru"?"Email-уведомления":lang==="en"?"Email notifications":"Email orqali bildirishnoma"} />
              <Check checked={false} label={lang==="ru"?"SMS-уведомления":lang==="en"?"SMS notifications":"SMS orqali bildirishnoma"} />
              <Check checked={true} label={lang==="ru"?"Push-уведомления":lang==="en"?"Push notifications":"Push bildirishnoma"} />
              <div style={{height:1, background:"var(--app-divider)", margin:"4px 0"}} />
              <div>
                <span className="label" style={{display:"block",marginBottom:8}}>
                  {lang==="ru"?"Язык интерфейса":lang==="en"?"Interface language":"Interfeys tili"}
                </span>
                <div className="row-gap" style={{gap:14}}>
                  {["uz","ru","en"].map(l => (
                    <Radio key={l} name="lng" value={l} checked={l === lang} onChange={() => {}} label={l === "uz" ? "O‘zbekcha" : l === "ru" ? "Русский" : "English"} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Right column — avatar + preview */}
        <aside style={{display:"flex", flexDirection:"column", gap:16}}>
          <div className="card">
            <div className="card-head"><h3>{t("editor.fields.avatar")}</h3></div>
            <div className="card-pad" style={{textAlign:"center"}}>
              <Avatar user={form.firstName || form.lastName ? form : { firstName:"?", lastName:"", avatarAccent: form.avatarAccent }} size={88} />
              <div style={{marginTop:12}}>
                <Dropzone
                  title={lang==="ru"?"Перетащите файл":lang==="en"?"Drop a file":"Faylni shu yerga tashlang"}
                  hint={t("editor.hint.avatar")}
                />
              </div>
              <div style={{marginTop:12}}>
                <span className="label" style={{display:"block",marginBottom:8,textAlign:"left"}}>
                  {lang==="ru"?"Цвет акцента":lang==="en"?"Accent color":"Aktsent rang"}
                </span>
                <div className="row-gap" style={{justifyContent:"flex-start"}}>
                  {["brand","analyst","diplomat","sentinel","explorer"].map(a => (
                    <button key={a} onClick={() => set("avatarAccent", a)}
                      className={`avatar-bg-${a}`}
                      style={{
                        width:26, height:26, borderRadius:"50%", border:"0",
                        cursor:"pointer",
                        boxShadow: form.avatarAccent === a ? "0 0 0 3px var(--app-surface), 0 0 0 5px var(--lp-indigo-500)" : "none"
                      }}
                      aria-label={a}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3>{lang==="ru"?"Сводка":lang==="en"?"Summary":"Qisqacha"}</h3></div>
            <div className="card-pad" style={{fontSize:13, lineHeight:1.7}}>
              <div className="row-gap" style={{justifyContent:"space-between"}}>
                <span className="muted">{t("editor.fields.role")}</span>
                <Chip tone="brand">{t("users.roles." + form.role)}</Chip>
              </div>
              <div className="row-gap" style={{justifyContent:"space-between", marginTop:6}}>
                <span className="muted">{t("editor.fields.status")}</span>
                <StatusChip status={form.status} />
              </div>
              <div className="row-gap" style={{justifyContent:"space-between", marginTop:6}}>
                <span className="muted">{t("editor.fields.department")}</span>
                <b>{form.department}</b>
              </div>
              <div className="row-gap" style={{justifyContent:"space-between", marginTop:6}}>
                <span className="muted">2FA</span>
                <b>{form.twoFA ? "✓" : "—"}</b>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

Object.assign(window, { UserEditor });
