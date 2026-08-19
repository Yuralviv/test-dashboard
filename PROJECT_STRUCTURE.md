# Карта проєкту MC-FE-board

Це **Next.js 15 App Router** + **React 19** + **MUI 7**. Шаблон Devias Kit, адаптований під dashboard. Усе важливе — у `src/`.

---

## Корінь проєкту

```
MC-FE-board/
├── package.json          # залежності, скрипти
├── pnpm-lock.yaml        # lockfile (pnpm)
├── next.config.mjs       # конфіг Next.js
├── tsconfig.json         # TypeScript, alias @/* → src/*
├── eslint.config.mjs     # ESLint
├── prettier.config.mjs   # Prettier
├── public/               # статика (картинки, favicon, лого)
├── src/                  # ← 99% роботи тут
├── .next/                # білд (генерується, не редагуємо)
└── node_modules/         # пакети
```

### Команди

| Команда | Опис |
|---------|------|
| `pnpm dev` | Dev-сервер |
| `pnpm build` | Production build |
| `pnpm typecheck` | Перевірка типів |
| `pnpm lint` | ESLint |

---

## Головна ідея архітектури

```
URL (браузер)
   ↓
src/app/.../page.tsx        ← маршрут (тонкий, збирає компоненти)
   ↓
src/components/...          ← UI і логіка екранів
   ↓
src/hooks/, src/lib/, src/contexts/   ← спільна логіка
```

**Alias:** `@/` = `src/`  
Приклад: `@/components/auth/sign-in-form` → `src/components/auth/sign-in-form.tsx`

---

## Маршрути → файли

| URL | Файл сторінки | Що там |
|-----|---------------|--------|
| `/` | `src/app/page.tsx` | Redirect на `/dashboard` |
| `/auth/sign-in` | `src/app/auth/sign-in/page.tsx` | Логін |
| `/auth/sign-up` | `src/app/auth/sign-up/page.tsx` | Реєстрація |
| `/auth/reset-password` | `src/app/auth/reset-password/page.tsx` | Скидання пароля |
| `/dashboard` | `src/app/dashboard/page.tsx` | Overview (графіки, KPI) |
| `/dashboard/customers` | `src/app/dashboard/customers/page.tsx` | Таблиця клієнтів |
| `/dashboard/integrations` | `src/app/dashboard/integrations/page.tsx` | Інтеграції |
| `/dashboard/settings` | `src/app/dashboard/settings/page.tsx` | Налаштування |
| `/dashboard/account` | `src/app/dashboard/account/page.tsx` | Профіль |
| `/errors/not-found` | `src/app/errors/not-found/page.tsx` | Сторінка помилки |

**Всі URL в одному місці:** `src/paths.ts` — використовуй його замість хардкоду `/dashboard/...`.

---

## Layout-и (обгортки сторінок)

```
app/layout.tsx
  ├── Theme + User + Localization (глобально)
  │
  ├── auth/*/page.tsx
  │     └── components/auth/layout.tsx
  │
  └── app/dashboard/layout.tsx
        ├── AuthGuard
        ├── SideNav + MainNav
        └── dashboard/*/page.tsx (контент)
```

| Файл | Роль |
|------|------|
| `src/app/layout.tsx` | Глобальний: тема MUI, контекст юзера, dayjs |
| `src/app/dashboard/layout.tsx` | Dashboard shell: sidebar, top nav, `AuthGuard` |
| `src/components/auth/layout.tsx` | Обгортка для auth-сторінок |

### Sidebar / меню

| Файл | Призначення |
|------|-------------|
| `src/components/dashboard/layout/config.ts` | Пункти меню |
| `src/components/dashboard/layout/side-nav.tsx` | Бокова навігація |
| `src/components/dashboard/layout/main-nav.tsx` | Верхня панель |
| `src/components/dashboard/layout/mobile-nav.tsx` | Мобільне меню |
| `src/components/dashboard/layout/nav-icons.tsx` | Іконки в меню |

---

## `src/` — детальна структура

```
src/
├── app/                    # Next.js App Router (маршрути)
│   ├── layout.tsx          # кореневий layout
│   ├── page.tsx            # /
│   ├── not-found.tsx       # 404
│   ├── auth/               # публічні auth-сторінки
│   ├── dashboard/          # захищена зона
│   └── errors/
│
├── components/
│   ├── auth/               # форми, guards, auth layout
│   ├── core/               # спільні UI-примітиви (logo, chart, theme)
│   └── dashboard/
│       ├── layout/         # shell dashboard
│       ├── overview/       # віджети головної (/dashboard)
│       ├── customer/       # customers page
│       ├── integrations/   # integrations page
│       ├── account/        # account page
│       └── settings/       # settings page
│
├── contexts/
│   └── user-context.tsx    # глобальний стан юзера
│
├── hooks/
│   ├── use-user.ts         # доступ до юзера
│   ├── use-popover.ts      # popover helper
│   └── use-selection.ts    # виділення рядків у таблицях
│
├── lib/
│   ├── auth/client.ts      # mock auth (sign in/up/out)
│   ├── logger.ts           # рівні логування
│   ├── default-logger.ts
│   ├── get-site-url.ts
│   └── is-nav-item-active.ts
│
├── styles/
│   ├── global.css          # глобальні CSS
│   └── theme/              # MUI theme (кольори, typography, overrides)
│
├── types/
│   ├── user.ts             # тип User
│   └── nav.d.ts            # тип NavItemConfig
│
├── config.ts               # назва сайту, themeColor, log level
└── paths.ts                # всі URL константи
```

---

## Де шукати конкретні речі

| Задача | Куди йти |
|--------|----------|
| **Нова сторінка в dashboard** | `src/app/dashboard/<name>/page.tsx` + компоненти в `src/components/dashboard/<name>/` |
| **Додати пункт меню** | `src/components/dashboard/layout/config.ts` + `src/paths.ts` |
| **Змінити sidebar/header** | `side-nav.tsx`, `main-nav.tsx`, `mobile-nav.tsx` |
| **Форма логіну/реєстрації** | `src/components/auth/sign-in-form.tsx`, `sign-up-form.tsx` |
| **Захист маршрутів** | `src/components/auth/auth-guard.tsx` (dashboard), `guest-guard.tsx` (auth) |
| **Логіка auth** | `src/lib/auth/client.ts` (зараз **mock**, не реальний API) |
| **Стан юзера** | `src/contexts/user-context.tsx` + `src/hooks/use-user.ts` |
| **Тема / кольори / шрифти** | `src/styles/theme/` → `create-theme.ts`, `colors.ts`, `components/` |
| **Графіки (ApexCharts)** | `src/components/core/chart.tsx` + `dashboard/overview/sales.tsx`, `traffic.tsx` |
| **Таблиця customers** | `src/components/dashboard/customer/customers-table.tsx` |
| **Логотип** | `src/components/core/logo.tsx` + `public/assets/logo*.svg` |
| **Назва сайту, meta** | `src/config.ts` |
| **Картинки, іконки** | `public/assets/` |
| **TypeScript типи** | `src/types/` |

---

## Auth — як це працює зараз

```
sign-in-form.tsx
      ↓
lib/auth/client.ts     ← mock: зберігає token у localStorage
      ↓
user-context.tsx       ← підтягує юзера
      ↓
auth-guard.tsx         ← якщо нема юзера → redirect на /auth/sign-in
```

**Важливо:** auth поки **фейковий** (Devias template). Для реального бекенду міняти переважно `src/lib/auth/client.ts` і, можливо, `user-context.tsx`.

Demo-юзер описаний у `client.ts` (`sofia@devias.io`).

---

## Тема MUI

| Файл / папка | Призначення |
|--------------|-------------|
| `components/core/theme-provider/theme-provider.tsx` | ThemeProvider |
| `components/core/theme-provider/emotion-cache.tsx` | Emotion cache (SSR) |
| `styles/theme/create-theme.ts` | Створення теми |
| `styles/theme/colors.ts`, `color-schemes.ts` | Палітра |
| `styles/theme/components/` | Override компонентів (Button, Card, Table...) |

Якщо кнопка/таблиця виглядає «не так» — шукай override у `styles/theme/components/`.

---

## Компоненти по зонах

### `components/auth/`

| Файл | Призначення |
|------|-------------|
| `sign-in-form.tsx` | Форма входу (react-hook-form + zod) |
| `sign-up-form.tsx` | Реєстрація |
| `reset-password-form.tsx` | Скидання пароля |
| `auth-guard.tsx` | Блокує dashboard без логіну |
| `guest-guard.tsx` | Не пускає залогіненого на auth-сторінки |
| `layout.tsx` | Split-layout auth-екранів |

### `components/core/` — перевикористовуване

| Файл | Призначення |
|------|-------------|
| `logo.tsx` | Логотип |
| `chart.tsx` | Обгортка ApexCharts |
| `localization-provider.tsx` | dayjs + MUI Date Pickers |
| `no-ssr.tsx` | Вимкнути SSR для компонента |
| `theme-provider/` | MUI + Emotion |

### `components/dashboard/overview/` — головна dashboard

`budget`, `sales`, `traffic`, `total-customers`, `total-profit`, `tasks-progress`, `latest-orders`, `latest-products` — віджети на `/dashboard`.

---

## Що не редагувати

- `.next/` — артефакти білду
- `node_modules/`
- `pnpm-lock.yaml` — оновлюється через `pnpm install`, не руками
- `next-env.d.ts` — автогенерація Next.js

---

## Типовий workflow

### Нова фіча в dashboard

1. Додай URL у `src/paths.ts`
2. Створи `src/app/dashboard/my-page/page.tsx`
3. UI винеси в `src/components/dashboard/my-page/`
4. Пункт меню — у `layout/config.ts`

### Змінити стилі глобально

→ `src/styles/theme/`

### Підключити реальний API

→ `src/lib/auth/client.ts` (auth) + нові файли типу `src/lib/api/` (поки такої папки немає — можна створити)

---

## Швидкий чеклист

```
Сторінка          → app/**/page.tsx
UI блок           → components/**/*
URL               → paths.ts
Меню              → components/dashboard/layout/config.ts
Auth              → lib/auth/client.ts + components/auth/*
Юзер у пам'яті    → contexts/user-context.tsx
Тема              → styles/theme/*
Статика           → public/assets/*
Конфіг сайту      → config.ts
```
