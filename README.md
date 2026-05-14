# React Admin Template

Admin panel starter kit. **React 18 + Vite + TypeScript + Ant Design**.

## Stack

- React 18, Vite, TypeScript (strict, path alias `@/*`)
- Ant Design 5 (Light/Dark theme switcher)
- React Router 6 (lazy routes + `Suspense`)
- TanStack Query (server state, caching, mutations)
- Zustand (auth, theme, lang) + `persist`
- React Hook Form + Zod (form validation)
- i18next (uz / ru / en)
- Axios (interceptors: token + 401 redirect)

## Folder structure

```
src/
├── components/
│   ├── common/        DataTable, ConfirmModal, PageHeader, PageLoader
│   └── layout/        MainLayout, Sidebar, Header
├── config/            env, antd-theme
├── constants/         storage/query keys, page sizes
├── hooks/             useDebounce
├── i18n/              setup + locales/{uz,ru,en}.json
├── lib/               axios, queryClient
├── pages/
│   ├── Dashboard/
│   ├── Login/
│   ├── NotFound/
│   └── Users/         list + create page + edit page + form/hooks/schema
├── providers/         ThemeProvider
├── routes/            AppRouter (lazy), ProtectedRoute
├── services/          users.service
├── store/             authStore, themeStore, langStore
├── styles/            global.css
├── types/             user, api
└── utils/             format, storage
```

## Scripts

```bash
npm install
npm run dev          # http://localhost:5173
npm run build
npm run preview
npm run lint
npm run type-check
npm run format
```

## Demo login

- Email: `admin@demo.uz`
- Parol: `admin123`

## ENV files

- `.env.development` — dev
- `.env.production` — prod build
- `.env.example` — repoga commit qiling, qiymatlari bo'sh

Barcha ENV o'zgaruvchilar `src/config/env.ts` orqali type-safe usulda olinadi.

## CRUD namuna (Users)

- `/users` — list (qidiruv, shahar filtri, sort, pagination, delete confirm)
- `/users/create` — yangi yaratish
- `/users/:id/edit` — tahrirlash

Yangi entity qo'shish uchun namuna:

1. `src/types/<entity>.ts` — type
2. `src/services/<entity>.service.ts` — API
3. `src/pages/<Entity>/` — `*Page.tsx`, `components/`, `hooks/`, `schemas/`
4. `routes/AppRouter.tsx` — lazy route + sidebar item
