# Be1lnash — Личный сайт-портфолио (IDE Workbench)

Личный сайт Саши (`Be1lnash`), объединяющий **IDE Workbench-оболочку в духе `konata.pro`** и **структуру блоков из наброска Excalidraw**, в палитре **Obsidian (`#08080a`) + Bone (`#F2EFE9`) + Copper (`#FF5A00`)**.

## Стек
- **React 19** + **TypeScript** + **Tailwind CSS v4** + **Framer Motion** + **Vite**
- **Шрифты:** `Nunito` (основной текст и заголовки) + `JetBrains Mono` (заголовок Hero, вкладки, спеки, терминал)

## Архитектура
- **IDE Workbench Shell:** левый `Activity Bar` (`48px`), верхние вкладки-файлы (`main.tsx`, `devices.tsx`, `projects.tsx`, `games.tsx`, `services.tsx`, `contacts.tsx`) с живым scroll-spy и интерактивная `Minimap` справа на десктопе.
- **`main.tsx`:** чистый центр без аватарки (`Be1lnash` + курсор, локация, МСК часы, CTA), 6 компактных плиток контактов (`Telegram`, `MAX`, `GitHub`, `Steam`, `Discord`, `Email`) и бегущая строка-лента.
- **`devices.tsx` («Устройства, девайсы и сетап»):** внешний скруглённый контейнер с 3 рядами — **Устройства** (7), **Девайсы** (5), **Сетап и ИИ** (6 AI-агентов + полоса стека).
- **`projects.tsx` («Чем занимаюсь»):** сетка **2×6 квадратных карточек** с подписью **`проекты` строго между 1-м и 2-м рядом**.
- **`games.tsx` («Игры»):** большой скруглённый контейнер (`Rob Run`, `PUBG Mobile` с оружием Метро/Классика, `Mobile Legends` с Эймоном и Ангелой).
- **`services.tsx`:** конструктор заявки с живым превью сообщения в Telegram `@go_minetik`.
- **`contacts.tsx`:** контакты + маркер **`EOF`**.

## Редактирование данных
Все личные данные, ссылки, игровые пулы и проекты: [`src/data/profile.ts`](src/data/profile.ts).

## Запуск и сборка
```bash
npm install
npm run dev
npm run build
```
