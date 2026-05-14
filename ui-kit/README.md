# Admin Panel Template — LeadPlus

A **production-ready starting point** for admin panels. Sidebar + header + content shell, full CRUD demo (Users), dashboard with KPIs, three languages (UZ / RU / EN), light + dark theme, and every common UI primitive pre-styled.

> Open **`index.html`** in the preview pane to see the live demo. Use the **Tweaks** button (bottom-right toolbar toggle) to swap theme, sidebar variant, and language.

---

## What's inside

```
ui-kit/
├── index.html                          ← demo entry — loads everything
├── README.md
└── src/
    ├── i18n.js                         ← UZ / RU / EN translation dictionary + window.t()
    ├── data.js                         ← mock data (47 users + activity feed)
    ├── app.jsx                         ← root <App/>, routing, theme/lang state
    ├── tweaks-panel.jsx                ← Tweaks panel (theme/sidebar/lang switcher)
    │
    ├── styles/
    │   ├── tokens-base.css             ← LeadPlus design tokens (colors, type, spacing, shadows)
    │   ├── theme.css                   ← Light/dark + sidebar light/dark overlays
    │   ├── app.css                     ← Layout shell (sidebar, header)
    │   ├── components.css              ← Buttons, inputs, switches, chips, cards
    │   └── components-2.css            ← Tables, modals, toasts, dropdowns, tabs, etc.
    │
    ├── components/
    │   ├── Primitives.jsx              ← <Btn>, <Input>, <Select>, <Check>, <Switch>, <Chip>, <Icon>
    │   ├── Overlays.jsx                ← <Modal>, <Menu>, <Tabs>, <Pagination>, <Toast>, <Dropzone>, <Skel>, <Empty>, <Avatar>
    │   └── Shell.jsx                   ← <Sidebar>, <Header>
    │
    └── pages/
        ├── Dashboard.jsx               ← KPIs, activity feed, system status, quick actions
        ├── Users.jsx                   ← Data table (search, sort, filter, bulk, paginate, delete)
        └── UserEditor.jsx              ← Create/Edit page (tabs, validation, form gallery)
```

---

## Components included

**Layout**
- Sidebar with grouped navigation, brand mark, user pill, dropdown menu
- Sticky header with breadcrumbs, global search (⌘K hint), language switcher, theme toggle, notifications dropdown

**Data display**
- KPI cards with sparklines (SVG, no chart lib needed)
- Data table — sortable columns, row hover, row click, bulk select, sticky header
- Status chips (success / warning / danger / info / brand / neutral)
- Avatar with 5 brand-accent gradients + initials fallback
- Activity feed
- Loading skeletons (shimmer animation)
- Empty state

**Forms**
- Text input (with optional icon)
- Select / dropdown
- Textarea
- Checkbox
- Radio
- Switch (toggle)
- File upload / dropzone (drag-and-drop)
- Field wrapper (label + hint + error)
- Inline validation

**Overlays**
- Modal (with icon, title, sub, body, footer actions) — Esc closes, click-outside closes
- Delete confirmation dialog
- Dropdown menu (auto-close on outside-click, danger variant)
- Toast notifications (success / error / info / warning, auto-dismiss)

**Navigation & feedback**
- Tabs (with optional count badges)
- Breadcrumbs
- Pagination with ellipses
- Filter chips
- Faux date-range button

**Table features (already wired)**
- Global search (header + per-page)
- Status filter (tabs)
- Role filter (select)
- Date range filter (UI)
- Column sort (asc/desc, ← →)
- Bulk select + bulk actions bar (delete, suspend, export)
- Pagination + page-size picker
- Row click → open editor; row menu → edit/email/reset/delete
- Sticky thead
- Empty state when no rows

---

## How the demo works

Two pages are wired:

1. **Dashboard** (`/`) — KPIs, recent activity, system status, quick actions, skeleton demo.
2. **Users** (`/users`) — full CRUD list.
   - Click **+ Yangi foydalanuvchi** → opens `UserEditor` in create mode.
   - Click any row → opens `UserEditor` in edit mode.
   - Row menu (⋮) → Edit / Delete.
   - Delete → confirm dialog → toast.
   - Bulk select → bulk action bar.

The other sidebar items (Analytics, Products, Orders, Messages, Settings) render an empty placeholder — copy the `Users` page structure when filling them in.

State is in-memory React state. Refresh = reset.

---

## Architecture recommendation (real Vite project)

When you scaffold the real codebase, here's the structure I'd use:

```
my-admin/
├── .env                                # VITE_API_URL, VITE_APP_NAME, etc.
├── .env.development
├── .env.production
├── .env.example                        # ← commit this, document every var
├── .gitignore                          # ← include .env, .env.local
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx                        # ReactDOM.createRoot, router, providers
    ├── App.tsx                         # <Routes> + <Suspense fallback={<Skeleton/>}>
    │
    ├── app/
    │   ├── router.tsx                  # createBrowserRouter + lazy() routes
    │   ├── providers.tsx               # QueryClientProvider, ThemeProvider, ToastProvider, I18nProvider
    │   └── layout/
    │       ├── AppLayout.tsx           # <Sidebar /> + <Header /> + <Outlet />
    │       ├── Sidebar.tsx
    │       └── Header.tsx
    │
    ├── pages/                          # lazy-loaded route components
    │   ├── Dashboard/
    │   │   ├── index.tsx               # default export → React.lazy() target
    │   │   ├── Dashboard.tsx
    │   │   ├── KpiCard.tsx
    │   │   └── ActivityFeed.tsx
    │   ├── Users/
    │   │   ├── index.tsx
    │   │   ├── UsersList.tsx           # table
    │   │   ├── UserEditor.tsx          # create/edit page
    │   │   └── api.ts                  # useUsersQuery, useCreateUser, etc.
    │   └── NotFound.tsx
    │
    ├── components/                     # reusable primitives (NOT page-specific)
    │   ├── ui/                         # Button, Input, Select, Switch, Modal, ...
    │   ├── data-table/
    │   │   ├── DataTable.tsx
    │   │   ├── TableToolbar.tsx
    │   │   └── usePagination.ts
    │   ├── feedback/                   # Toast, Skeleton, Empty
    │   └── icons/                      # lucide-react re-exports (or inline)
    │
    ├── lib/
    │   ├── api.ts                      # axios/fetch instance, interceptors, auth header
    │   ├── queryClient.ts              # TanStack Query config
    │   ├── i18n.ts                     # i18next init (uz/ru/en)
    │   └── utils.ts                    # cn(), formatDate, relTime, etc.
    │
    ├── hooks/
    │   ├── useDebounce.ts
    │   ├── useLocalStorage.ts
    │   └── useTheme.ts                 # reads/writes data-theme + localStorage
    │
    ├── stores/                         # zustand / jotai (UI state — auth, sidebar collapsed, theme)
    │   ├── authStore.ts
    │   └── uiStore.ts
    │
    ├── locales/
    │   ├── uz.json
    │   ├── ru.json
    │   └── en.json
    │
    ├── styles/
    │   ├── tokens.css                  # CSS variables (copy from this template)
    │   ├── theme.css                   # light/dark overlays
    │   └── globals.css                 # body resets, layout
    │
    └── types/
        ├── api.ts                      # generated types from your OpenAPI spec
        └── domain.ts                   # User, Order, etc.
```

### Recommended dependencies

```bash
# Core
npm i react react-dom react-router-dom

# Server state
npm i @tanstack/react-query @tanstack/react-query-devtools

# Forms + validation
npm i react-hook-form @hookform/resolvers zod

# UI state
npm i zustand                       # tiny, no boilerplate

# i18n
npm i i18next react-i18next i18next-browser-languagedetector

# Network
npm i axios

# Icons
npm i lucide-react

# Date
npm i date-fns                      # bundle-friendly

# Tables (optional, for >10k rows)
npm i @tanstack/react-table         # headless table primitives

# Dev
npm i -D vite @vitejs/plugin-react typescript @types/react @types/react-dom
npm i -D eslint prettier eslint-plugin-react-hooks @typescript-eslint/parser
```

### Lazy loading pattern (TanStack Router or React Router v6)

```tsx
// src/app/router.tsx
import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import AppLayout from "./layout/AppLayout";
import { PageSkeleton } from "@/components/feedback/Skeleton";

const Dashboard   = lazy(() => import("@/pages/Dashboard"));
const UsersList   = lazy(() => import("@/pages/Users/UsersList"));
const UserEditor  = lazy(() => import("@/pages/Users/UserEditor"));
const Analytics   = lazy(() => import("@/pages/Analytics"));

const lazyEl = (El: any) => (
  <Suspense fallback={<PageSkeleton />}>
    <El />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true,          element: lazyEl(Dashboard)  },
      { path: "users",        element: lazyEl(UsersList)  },
      { path: "users/new",    element: lazyEl(UserEditor) },
      { path: "users/:id",    element: lazyEl(UserEditor) },
      { path: "analytics",    element: lazyEl(Analytics)  },
    ],
  },
]);
```

### TanStack Query pattern

```ts
// src/pages/Users/api.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

const KEY = ["users"] as const;

export const useUsersQuery = (params: UserListParams) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn:  () => api.get("/users", { params }).then(r => r.data),
    placeholderData: (prev) => prev,         // smooth pagination
    staleTime: 30_000,
  });

export const useCreateUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: UserInput) => api.post("/users", input).then(r => r.data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/users/${id}`),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: KEY });
      const prev = qc.getQueriesData({ queryKey: KEY });
      qc.setQueriesData({ queryKey: KEY }, (old: any) => ({
        ...old,
        items: old.items.filter((u: any) => u.id !== id),
      }));
      return { prev };
    },
    onError: (_e, _id, ctx) => ctx?.prev?.forEach(([k, v]) => qc.setQueryData(k, v)),
    onSettled: () => qc.invalidateQueries({ queryKey: KEY }),
  });
};
```

### `.env.example`

```env
# App
VITE_APP_NAME=LeadPlus Admin
VITE_APP_VERSION=$npm_package_version

# API
VITE_API_URL=https://api.example.com
VITE_API_TIMEOUT_MS=15000

# Auth
VITE_AUTH_TOKEN_KEY=lp.auth.token
VITE_AUTH_REFRESH_KEY=lp.auth.refresh

# Features
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DARK_MODE=true
VITE_DEFAULT_LANGUAGE=uz

# Sentry / monitoring (optional)
VITE_SENTRY_DSN=
```

### Theme + i18n setup

- **Theme:** apply `data-theme="dark|light"` and `data-sidebar="dark|light"` on `<html>` from a small `useTheme()` hook backed by `localStorage`. All CSS variables flip automatically (see `src/styles/theme.css`).
- **i18n:** init i18next with three resources (`uz.json`, `ru.json`, `en.json`), detect from `navigator.language`, persist to `localStorage`. Use the `useTranslation()` hook in components.

### Routing rules of thumb

- One route = one lazy-loaded chunk.
- Page components live in `pages/<Feature>/` and own their `api.ts`.
- Reusable building blocks live in `components/`. Never import from `pages/` into `components/`.
- Each page wraps its async data in `<Suspense>` + `<ErrorBoundary>`.

---

## Design system

Built on the **LeadPlus design system** — see `src/styles/tokens-base.css` for the full token list (colors, type, spacing, shadows, motion).

- **Primary:** indigo `#5B5FEF`
- **Type:** Fraunces (display headings) + Inter (UI) + JetBrains Mono (numbers)
- **Radii:** 8 / 12 / 14 / 16 / 20
- **Motion:** `cubic-bezier(0.22, 1, 0.36, 1)` out-expo, 120 / 200 / 360ms

Light and dark themes are both first-class. Toggle from the header sun/moon button, or via the Tweaks panel.

---

## Known caveats

- This is an **HTML prototype** using inline-Babel JSX so you can preview without a build step. For production, port to the structure above.
- Mock data is in-memory; refresh resets state.
- Sidebar is not collapsible in this template — easy to add as a follow-up.
- No real auth flow / login page — add as a separate route group `(auth)/` outside the `AppLayout`.
