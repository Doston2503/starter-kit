/* Mock user data + helpers */
window.MOCK_USERS = (function () {
  const firstNames = ["Aliyev","Karimova","Yusupov","Tashkentov","Rahimova","Eshmatova","Saidov","Tursunov","Mirzayev","Nazarov","Olimov","Akhmedov","Yusupova","Sharipova","Kamalov","Sodikova","Iskandarov","Bobur","Ulug‘bek","Madina","Diyora","Sevara","Sardor","Otabek","Aziza","Komron","Bekzod","Nilufar","Shahnoza","Jasur","Dilshod","Gulnora","Sherzod","Zilola","Rustam"];
  const lastNames = ["Aliyev","Karimov","Yusupov","Tashkentov","Rahimov","Eshmatov","Saidov","Tursunov","Mirzayev","Nazarov","Olimov","Akhmedov","Sharipov","Kamalov","Sodikov","Iskandarov","Tokhtayev","Ergashev","Kasimov","Mahmudov","Rustamov"];
  const roles = ["admin","manager","editor","viewer"];
  const statuses = ["active","pending","invited","suspended"];
  const departments = ["Engineering","Marketing","Sales","Finance","Operations","Support","HR","Product"];
  const accents = ["analyst","diplomat","sentinel","explorer","brand"];

  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function randDate(daysBack) {
    const d = new Date();
    d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
    return d.toISOString();
  }

  // Deterministic seed-ish ordering for stable demo
  const out = [];
  let seed = 1;
  function r() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  function pick(a) { return a[Math.floor(r() * a.length)]; }

  for (let i = 1; i <= 47; i++) {
    const first = pick(firstNames);
    const last  = pick(lastNames);
    const role  = pick(roles);
    const status = pick(statuses);
    const dept   = pick(departments);
    const accent = pick(accents);
    const daysBack = Math.floor(r() * 380) + 1;
    const lastDays = Math.floor(r() * 30);
    const j = new Date(); j.setDate(j.getDate() - daysBack);
    const ls = new Date(); ls.setDate(ls.getDate() - lastDays);
    out.push({
      id: i,
      firstName: first,
      lastName: last,
      email: (first + "." + last).toLowerCase().replace(/[^a-z.]/g,"") + "@leadplus.uz",
      phone: "+998 (" + (90 + Math.floor(r()*9)) + ") " + String(Math.floor(r()*900)+100) + "-" + String(Math.floor(r()*90)+10) + "-" + String(Math.floor(r()*90)+10),
      role,
      status,
      department: dept,
      avatarAccent: accent,
      joinedAt: j.toISOString(),
      lastSeen: ls.toISOString()
    });
  }
  return out;
})();

window.MOCK_ACTIVITY = [
  { id: 1, type: "create", who: "Sherzod Aliyev", what: "added a new user", target: "Madina Karimova", minsAgo: 4, accent: "analyst" },
  { id: 2, type: "update", who: "Otabek Yusupov", what: "updated role for", target: "Bekzod Tursunov", minsAgo: 12, accent: "sentinel" },
  { id: 3, type: "export", who: "Sevara Saidova", what: "exported", target: "active-users.csv", minsAgo: 38, accent: "explorer" },
  { id: 4, type: "delete", who: "Komron Mirzayev", what: "removed", target: "test-account@leadplus.uz", minsAgo: 62, accent: "diplomat" },
  { id: 5, type: "invite", who: "Diyora Sharipova", what: "invited", target: "3 new members", minsAgo: 95, accent: "brand" },
  { id: 6, type: "login", who: "Sardor Olimov", what: "signed in from", target: "Tashkent, UZ", minsAgo: 142, accent: "sentinel" },
  { id: 7, type: "update", who: "Aziza Akhmedova", what: "changed password", target: "", minsAgo: 188, accent: "analyst" }
];
