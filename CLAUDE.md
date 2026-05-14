# Project: React Admin Template

Bu admin panel uchun **starter kit / shablon**. Yangi proyektlar shu yerdan boshlanadi. Hamma narsa namuna asosida qurilgan — yangi feature qo'shishda **mavjud namunalarni qayta ishlatish majburiy**.

---

## ⚠️ Yangi feature/page qo'shishdan oldin — har safar bajarish

Boshlashdan **avval** quyidagilarni o'qib chiq:

1. **`src/pages/Users/`** — bu **referens namuna**. Har qanday yangi entity (Products, Orders, Categories, va h.k.) shu strukturani **aynan takrorlashi** kerak:
   ```
   src/pages/<Entity>/
   ├── <Entity>Page.tsx          # list (DataTable, search, filter, delete confirm)
   ├── <Entity>CreatePage.tsx    # create — alohida page (modal EMAS)
   ├── <Entity>EditPage.tsx      # edit — alohida page (modal EMAS)
   ├── components/
   │   └── <Entity>Form.tsx      # reusable form (Create va Edit ikkalasi ishlatadi)
   ├── hooks/
   │   └── use<Entity>.ts        # useList / useCreate / useUpdate / useDelete (TanStack Query)
   └── schemas/
       └── <entity>Schema.ts     # Zod schema + inferred type
   ```

2. **`src/components/common/`** — qayta ishlatiladigan komponentlar. **Mavjudini ishlat, dublikat YOZMA**:
   - `DataTable` — har qanday jadval uchun (pagination, sort, scroll konfiguratsiyalangan)
   - `PageHeader` — har bir sahifa boshida (title + subtitle + extra actions)
   - `ConfirmModal` — barcha o'chirish/tasdiqlash uchun
   - `PageLoader` — Suspense fallback

3. **`src/components/layout/`** — `MainLayout`, `Sidebar`, `Header`. Sidebar item qo'shish uchun [Sidebar.tsx](src/components/layout/Sidebar.tsx)'dagi `items` arrayiga qo'sh.

---

## Qoidalar (qattiq)

### Create / Edit har doim ALOHIDA PAGE
- Modal ichida form **YOZMA**. Faqat `ConfirmModal` (delete/confirmation) uchun modal ishlat.
- Route'lar: `/<entity>/create`, `/<entity>/:id/edit`.
- Form `components/<Entity>Form.tsx` da reusable bo'lishi shart — Create va Edit ikkalasi import qiladi.

### Routing — har doim LAZY
- Yangi page qo'shsang [routes/AppRouter.tsx](src/routes/AppRouter.tsx) da `lazy(() => import(...))` ishlat.
- `withSuspense(...)` bilan o'rab `PageLoader` fallback ber.
- Protected route ichida (sidebar ko'rinadigan joyda) `children` array'iga qo'sh.

### Data fetching — har doim TanStack Query + service
- API chaqiriqlari [src/services/](src/services/)'da `<entity>.service.ts` faylida.
- Component ichidan to'g'ridan-to'g'ri `axios` chaqirma — `usersService` patterniga amal qil.
- Hook'lar [src/pages/<Entity>/hooks/use<Entity>.ts](src/pages/Users/hooks/useUsers.ts)'da: `useQuery` + `useMutation`, `onSuccess`'da `queryClient.setQueryData` yoki `invalidateQueries`.
- Mutation hook'lari ichida success/error message `App.useApp().message` orqali, i18n key bilan.
- `QUERY_KEYS` [src/constants/index.ts](src/constants/index.ts)'da centralizatsiya qilingan — yangi entity qo'shsang shu yerga qo'sh.

### Forms — RHF + Zod + Controller
- Zod schema → `zodResolver` → `useForm`.
- AntD inputs `Controller` bilan o'rab ishlatiladi (`<Form.Item>` ichida).
- Default qiymatlar reusable form'da `defaultValues` prop orqali keladi.

### State — Zustand
- Global state uchun [src/store/](src/store/)'da yangi store yarat (`<name>Store.ts`).
- Persist kerak bo'lsa `persist` middleware ishlat (`STORAGE_KEYS`'ga key qo'sh).

### i18n — har doim
- Hardcode string **yozma**. Faqat `t('namespace.key')` orqali.
- Yangi key qo'shsang **uchchala faylga** (`uz.json`, `ru.json`, `en.json`) qo'sh.
- Namespace tartibi: `common`, `menu`, `auth`, `<entity>`, `validation`, `errors`.
- Til boshqaruvi `langStore` (Zustand persist) orqali. i18n initial qiymatni shu yerdan oladi ([src/i18n/index.ts](src/i18n/index.ts)).

### Icons — faqat `lucide-react`
- `@ant-design/icons` **ishlatilMA**. Hamma joyda `lucide-react`'dan import qil.
- Size'ni har doim explicit ber: inline (input prefix, tag, table action) — `size={16}`; header/large button — `size={18}`; statistic card — `size={22}`.
- AntD `Button icon={...}` / `Input prefix={...}` / `Menu items.icon` / `Modal title` lucide komponentini qabul qiladi.
- Color: theme'dan keladi. `currentColor`'ga tayanadi — alohida color berishdan oldin parent text rangga ishon.

### Theme / Style — LeadPlus design system
- **Design tokens** [src/styles/tokens.css](src/styles/tokens.css) — barcha ranglar, radii, shadow, motion shu yerda CSS variable sifatida.
- **AntD theme** [src/config/antd-theme.ts](src/config/antd-theme.ts) — tokenlarning JS qarshi-aksi (AntD componentlari uchun).
- **Ikkalasi sinxron bo'lishi shart.** Yangi rang qo'shsang, ikkala faylga ham qo'sh.
- **CSS variable ishlat:** `var(--app-fg)`, `var(--app-border)`, `var(--lp-indigo-500)`, va h.k. Hex'ni hardcode qilma.
- **Theme switch:** [ThemeProvider.tsx](src/providers/ThemeProvider.tsx) `<html data-theme="light|dark">` o'rnatadi — CSS variables avtomatik flip qiladi.
- **Brand primary:** `#5B5FEF` (indigo-500). Boshqa rang ishlatma.
- **Radii:** Button 10px, Card 14px, Input 10px, Modal 14px (`r-md` / `r-xl` tokenlar).
- **Inline style minimal** — layout-spesifik (margin/padding/grid) joiz, lekin ranglar har doim CSS variabledan.
- AntD `App` wrapper [src/App.tsx](src/App.tsx)'da o'rnatilgan — `message`/`notification`/`modal` har doim `App.useApp()` orqali ishlatilsin.

### Dashboard / KPI patternlari
- KPI cardlari [KpiCard.tsx](src/components/common/KpiCard.tsx) komponenti orqali: uppercase eyebrow label + katta value + delta (↑ green / ↓ red) + sparkline.
- Sparkline [Sparkline.tsx](src/components/common/Sparkline.tsx) — SVG, lib kerakmas.
- KPI klassi `.kpi` [global.css](src/styles/global.css)'da defined, qayta foydalan.

### Path alias
- Import'lar har doim `@/...` orqali (`@/components/...`, `@/lib/...`). Relative `../../`'dan qoch.

### TypeScript
- `any` ishlatma — `unknown` yoki aniq type.
- Types [src/types/](src/types/)'da centralizatsiya, entity-spesifik types `<entity>.ts` faylida.
- `UserCreateInput`, `UserUpdateInput` patterniga amal qil.

### ENV
- Yangi env o'zgaruvchi qo'shsang **4 joyga**: `.env`, `.env.development`, `.env.production`, `.env.example`.
- [src/config/env.ts](src/config/env.ts)'da type-safe o'qib ber.
- [src/vite-env.d.ts](src/vite-env.d.ts)'da `ImportMetaEnv`'ga qo'sh.

---

## Qisqa checklist — yangi entity qo'shishda

- [ ] `src/types/<entity>.ts` — interface, CreateInput, UpdateInput
- [ ] `src/services/<entity>.service.ts` — list/getById/create/update/remove
- [ ] `src/constants/index.ts` — `QUERY_KEYS.<entity>` qo'sh
- [ ] `src/pages/<Entity>/schemas/<entity>Schema.ts` — Zod
- [ ] `src/pages/<Entity>/hooks/use<Entity>.ts` — Query + 3 ta Mutation
- [ ] `src/pages/<Entity>/components/<Entity>Form.tsx` — reusable form
- [ ] `src/pages/<Entity>/<Entity>Page.tsx` — list page (DataTable + filtrlar)
- [ ] `src/pages/<Entity>/<Entity>CreatePage.tsx`
- [ ] `src/pages/<Entity>/<Entity>EditPage.tsx`
- [ ] `src/i18n/locales/{uz,ru,en}.json` — `<entity>` namespace
- [ ] `src/routes/AppRouter.tsx` — 3 ta lazy route
- [ ] `src/components/layout/Sidebar.tsx` — menu item + icon

---

## Skriptlar

```bash
npm run dev          # http://localhost:5173
npm run build
npm run type-check
npm run lint
```

## Demo login
`admin@demo.uz` / `admin123`

## API
JSONPlaceholder (https://jsonplaceholder.typicode.com) — mock backend. Real API'ga o'tish uchun faqat `VITE_API_BASE_URL`'ni o'zgartir.
