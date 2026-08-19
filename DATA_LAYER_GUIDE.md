# TanStack Query + Zustand — простий гайд

Не теорія. Тільки **як працює сторінка Devices у нашому проєкті** і куди класти код далі.

---

## За 30 секунд

| Інструмент | Простими словами | У нас де |
|------------|------------------|----------|
| **TanStack Query** | «Сходи на бек, принеси дані, запам’ятай, покажи loading/error» | список devices |
| **Zustand** | «Що юзер клікнув/ввів — тільки в браузері» | search, page таблиці |
| **useState** | «Відкрита модалка на 1 екрані» | яка device відкрита в Details |

**Не плутай:** devices з API — **Query**. Текст у пошуку — **Zustand**. Відкрита модалка — **useState** (достатньо, не треба в store).

---

## Що відбувається, коли ти відкриваєш `/dashboard/devices`

```
1. Браузер рендерить devices-page-content.tsx

2. useDevices() каже Query: «дай devices»
   → getDevices() робить GET /devices
   → поки чекаємо: CircularProgress
   → якщо помилка: Alert + Retry
   → якщо ок: масив devices

3. Zustand дає search і page
   → filterDevices() відсікає по пошуку
   → paginateDevices() ріже на сторінки

4. DevicesTable малює ICCID, IMEI, Model + кнопку Details

5. Клік Details → useState зберігає device → модалка + карта
```

Ось і весь flow. Три джерела стану — три різні задачі.

---

## Файли: «що шукати, коли…»

### «Мені треба змінити URL бекенду»
→ `.env.local` → `NEXT_PUBLIC_API_URL`

### «Мені треба змінити запит до API»
→ `src/lib/api/devices.ts` — одна функція = один endpoint

### «Як виглядає device з беку (типи)?»
→ `src/types/device.ts`

### «Де fetch і обробка помилок HTTP?»
→ `src/lib/api/client.ts` — **один раз на весь проєкт**, не чіпай у компонентах

### «Де підключити Query до React?»
→ `src/hooks/queries/use-devices.ts` — тут `useQuery(...)`

### «Де search / page таблиці?»
→ `src/stores/devices-store.ts`

### «Де все збирається на екрані?»
→ `src/components/dashboard/device/devices-page-content.tsx` — **головний файл сторінки**

### «Де тільки UI таблиці?»
→ `devices-table.tsx` — отримує `rows`, нічого не fetchить

### «Де модалка і карта?»
→ `device-details-modal.tsx` + `device-location-map.tsx`

### «Чому useQuery працює?»
→ `src/components/core/query-provider.tsx` обгорнутий у `app/layout.tsx`

---

## TanStack Query — одна аналогія

**Query = офiciant у ресторані.**

| Ти (компонент) | Офiciant (Query) |
|----------------|------------------|
| «Принеси devices» | йде на кухню (API) |
| Чекаєш за столом | `isLoading` |
| Страва прийшла | `data` |
| Кухня згоріла | `isError` |
| «Принеси ще раз» | `refetch()` |
| Повернувся через 5 хв | дає з cache, не чекає API знову |

**Ти не бігаєш на кухню сам** — не пиши `useEffect + fetch` у компоненті.

Мінімальний код:

```typescript
// hooks/queries/use-devices.ts
export function useDevices() {
  return useQuery({
    queryKey: ['devices', 'list'],   // ім’я в cache
    queryFn: getDevices,             // звідки взяти
  });
}
```

```typescript
// у компоненті
const { data, isLoading, isError, refetch } = useDevices();
```

Все. Loading, error, cache — вже всередині.

---

## Zustand — одна аналогія

**Zustand = блокнот на столі.**

Туди пишеш те, що **не на сервері**:
- що ввели в search
- яка сторінка pagination

```typescript
// stores/devices-store.ts
export const useDevicesStore = create((set) => ({
  search: '',
  setSearch: (search) => set({ search, page: 0 }),
}));
```

```typescript
// у компоненті
const search = useDevicesStore((s) => s.search);
const setSearch = useDevicesStore((s) => s.setSearch);
```

**Не клади в Zustand:** список devices з API — це робота Query.

---

## useState — коли достатньо

Модалка Details — відкрита/закрита + який device:

```typescript
const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
```

Живе тільки на цій сторінці → **не треба Zustand**.

---

## Три шари — запам’ятай візуально

```
┌─────────────────────────────────────┐
│  UI (tsx)                           │  таблиця, модалка, кнопки
│  devices-page-content.tsx           │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  React hooks                        │  useDevices()  useDevicesStore()
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  API (без React)                    │  getDevices() → client.ts → fetch
└─────────────────────────────────────┘
```

**Правило:** React-компонент **ніколи** не робить `fetch` напряму.

---

## Додаєш нову сторінку (наприклад Settings з API)

Копіюй Devices, зміни 4 речі:

| # | Що | Файл |
|---|-----|------|
| 1 | Тип | `types/settings.ts` |
| 2 | `getSettings()` | `lib/api/settings.ts` |
| 3 | `useSettings()` | `hooks/queries/use-settings.ts` |
| 4 | UI | `components/.../settings-page-content.tsx` |

Zustand — **тільки якщо** є search/filters/page. Немає — не створюй store.

---

## POST / PUT (коли додаси «Create device»)

```typescript
const queryClient = useQueryClient();

useMutation({
  mutationFn: createDevice,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['devices'] });
    // ↑ «офiciant, список застарів — принеси свіжий»
  },
});
```

---

## Три помилки — не роби

1. **`fetch` у компоненті** → тільки через `lib/api/`
2. **Devices з API в Zustand** → тільки Query
3. **Search у Query** → тільки Zustand або useState

---

## Env

```env
# .env.local
NEXT_PUBLIC_API_URL=https://be-test-app-production.up.railway.app
```

Без цього — `undefined/devices` і все падає.

---

## Шпаргалка на холодильник

```
API дані?        → Query (useDevices)
Юзер ввів текст? → Zustand (search)
Модалка?         → useState
HTTP?            → lib/api/client.ts
Сторінка?        → *-page-content.tsx
```

---

## Як вчитись далі

1. Відкрий `devices-page-content.tsx` — прочитай зверху вниз (20 хв)
2. В DevTools → Network подивись `GET /devices`
3. Внизу екрана (dev) — React Query Devtools → подивись cache
4. Зміни `placeholder` у search — побачиш Zustand в дії
5. Додай `console.log` у `getDevices()` — один раз побачиш, що Query викликає API

Коли щось не зрозуміло — питай не «що таке Query», а **«де в нашому проєкті живе X?»**. Відповідь завжди в таблиці «Файли: що шукати» вище.
