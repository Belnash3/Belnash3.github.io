import type {
  ContactItem,
  GameItem,
  ProjectItem,
  ServiceItem,
  SetupItem,
  StackGroup,
} from './types'

/**
 * Единственный файл с твоими данными — меняй ссылки, ID, ранги,
 * проекты и опциональные поля (VK / Epic Games) прямо здесь.
 */
export const PROFILE = {
  handle: 'Be1lnash',
  name: { ru: 'Саша', en: 'Sasha' },
  age: 20,
  tagline: 'Code. Flash. Print. Repeat.',
  status: {
    ru: 'Просто показываю свой стек и сетап',
    en: 'Just showcasing my stack & setup',
  },
  location: {
    ru: 'Орехово-Зуево / Ликино-Дулёво, МО',
    en: 'Orekhovo-Zuyevo / Likino-Dulevo, MO',
  },
  coords: '55.80°N · 38.96°E',
  timezone: 'Europe/Moscow',
  telegramHandle: 'go_minetik',
  telegramUrl: 'https://t.me/go_minetik',
  maxUrl: 'https://max.ru/u/f9LHodD0cOIcG5D5pH12xh1hZ4ukDFVFmBiC87whk-sYLWjao2uKFwTO71E',
  githubUrl: 'https://github.com/Belnash3',
  steamUrl: 'https://steamcommunity.com/id/belnash/',
  discordUsername: 'be1lnash',
  discordId: '494598936904990740',
  email: 'be1lnash2416@gmail.com',
  /** Опциональные поля — заполни при желании, иначе аккуратно скрыты */
  optional: {
    epicGamesName: '',
    epicGamesUrl: '',
  },
  heroIntro: {
    ru: '20 лет, технарь-энтузиаст и фрилансер. Сижу на Arch + KDE Plasma, прошиваю Яндекс Станцию, портирую софт с macOS на Linux, печатаю на Sapphire Pro и гоняю сразу 6 AI-агентов.',
    en: '20 y.o. tinkerer & freelancer. Daily-driving Arch + KDE Plasma, flashing Yandex Station, porting macOS tools to Linux, printing on Sapphire Pro, and orchestrating 6 AI agents at once.',
  },
  aboutLead: {
    ru: 'Люблю, когда железо работает на меня, а не на облако. Собираю ПК, ковыряю прошивки, держу домашний сервер, автоматизирую рутину и берусь за адекватные заказы — от VPN и ботов до сайтов, 3D-деталей и портов под Linux.',
    en: 'I like hardware that works for me instead of someone else’s cloud. I build PCs, mod firmware, run a home server, automate workflows, and take on practical freelance gigs — from VPNs and bots to sites, 3D parts, and Linux ports.',
  },
}

export const TRAITS = [
  {
    id: 'freelance',
    label: { ru: 'Фрилансер', en: 'Freelancer' },
    desc: {
      ru: 'Беру заказы напрямую — без менеджеров и воды',
      en: 'Direct work with clients — no fluff or middlemen',
    },
  },
  {
    id: 'foss',
    label: { ru: 'Linux & Self-hosted', en: 'Linux & Self-hosted' },
    desc: {
      ru: 'Open-source, приватность и свои сервисы без лишних облаков',
      en: 'Open-source, privacy, and local services over extra clouds',
    },
  },
  {
    id: 'maker',
    label: { ru: 'Мейкер и модинг', en: 'Maker & Modding' },
    desc: {
      ru: 'Пайка, электроника, 3D-печать и кастомные клавиатуры',
      en: 'Soldering, electronics, 3D printing & custom keyboards',
    },
  },
  {
    id: 'ai',
    label: { ru: '6 AI-агентов', en: '6 AI Agents' },
    desc: {
      ru: 'Пробую свежие агенты в день релиза и связываю их в один пайплайн',
      en: 'Testing new agents on day one and chaining them together',
    },
  },
  {
    id: 'hardware',
    label: { ru: 'Железный энтузиаст', en: 'Hardware Geek' },
    desc: {
      ru: 'Сборки, апгрейд ПК, тюнинг и разгон без паники',
      en: 'PC builds, upgrades, tuning & practical overclocking',
    },
  },
  {
    id: 'vibe',
    label: { ru: 'Ночной кодинг и коты', en: 'Late-night Code & Cats' },
    desc: {
      ru: 'Музыка в Buds2 Pro, терминал, уютный локальный вайб',
      en: 'Music on Buds2 Pro, terminal open, cozy local vibe',
    },
  },
]

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'linux',
    title: { ru: 'Системы и Linux', en: 'Systems & Linux' },
    items: ['Arch Linux', 'KDE Plasma', 'Omarchy', 'Bash', 'systemd'],
    accentNote: { ru: 'Ежедневная среда', en: 'Daily driver' },
  },
  {
    id: 'python',
    title: { ru: 'Python и боты', en: 'Python & Bots' },
    items: ['Python', 'aiogram', 'Telegram Bot API', 'Automation', 'CLI Tools'],
    accentNote: { ru: 'Скрипты и боты', en: 'Bots & scripting' },
  },
  {
    id: 'web',
    title: { ru: 'Frontend и веб', en: 'Frontend & Web' },
    items: ['JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    accentNote: { ru: 'Сайты и UI', en: 'Sites & UI' },
  },
  {
    id: 'infra',
    title: { ru: 'Инфра и сети', en: 'Infra & Networking' },
    items: ['Docker', 'Self-hosted', 'VPN', 'SSH', 'Nginx', 'Home Servers'],
    accentNote: { ru: 'Свои узлы', en: 'Own nodes' },
  },
  {
    id: 'lowlevel',
    title: { ru: 'Прошивки и порты', en: 'Firmware & Ports' },
    items: ['C / C++', 'Firmware Modding', 'Reverse Eng.', 'macOS → Linux', 'Linux Audio/IPC'],
    accentNote: { ru: 'Глубже уровня ОС', en: 'Below the surface' },
  },
  {
    id: 'cad',
    title: { ru: '3D и мейкерство', en: '3D & Maker' },
    items: ['SolidCraft', 'Blender', 'CAD', 'Klipper', 'Marlin', 'CoreXY'],
    accentNote: { ru: 'От CAD до стола', en: 'From CAD to bed' },
  },
]

export const SETUP_ITEMS: SetupItem[] = [
  // DEVICES (7)
  {
    id: 'main-pc',
    category: 'device',
    icon: 'cpu',
    name: 'Main PC',
    subtitle: { ru: 'Arch Linux · KDE Plasma', en: 'Arch Linux · KDE Plasma' },
    role: { ru: 'Основная рабочая и игровая станция', en: 'Primary workstation & gaming rig' },
    badge: { ru: 'Основной ПК', en: 'Main Rig' },
    specs: [
      { label: { ru: 'ОС / DE', en: 'OS / DE' }, value: 'Arch Linux + KDE Plasma' },
      { label: { ru: 'Процессор', en: 'CPU' }, value: 'Intel Xeon E5-2650 v4' },
      { label: { ru: 'Видеокарта', en: 'GPU' }, value: 'AMD Radeon RX 5500 XT 8GB' },
      { label: { ru: 'ОЗУ', en: 'RAM' }, value: '32 GB DDR4' },
      { label: { ru: 'Накопитель', en: 'Storage' }, value: '512 GB SSD' },
    ],
    details: {
      ru: 'Рабочая лошадка для разработки, портирования, 3D-моделирования, AI-агентов и вечерних каток в Rob Run. Многопоточный Xeon отлично тащит сборки, контейнеры и параллельные задачи.',
      en: 'Workhorse for dev, porting, 3D modeling, AI agents, and evening Rob Run sessions. Multi-threaded Xeon chews through builds, containers, and parallel tasks.',
    },
    tags: ['Arch Linux', 'KDE Plasma', 'Xeon', 'AMD'],
    image: './devices/main-pc.webp',
    featured: true,
  },
  {
    id: 'laptop',
    category: 'device',
    icon: 'laptop',
    name: 'Laptop',
    subtitle: { ru: 'Omarchy · Core i5 4th gen', en: 'Omarchy · Core i5 4th gen' },
    role: { ru: 'Мобильный терминал и ноут для выездов', en: 'Portable terminal & on-the-go laptop' },
    badge: { ru: 'Ноутбук', en: 'Laptop' },
    specs: [
      { label: { ru: 'ОС', en: 'OS' }, value: 'Omarchy' },
      { label: { ru: 'Процессор', en: 'CPU' }, value: 'Intel Core i5 (4th gen)' },
      { label: { ru: 'Графика', en: 'GPU' }, value: 'Radeon 520M' },
      { label: { ru: 'ОЗУ', en: 'RAM' }, value: '8 GB DDR3L' },
      { label: { ru: 'Накопитель', en: 'Storage' }, value: '256 GB SSD' },
    ],
    details: {
      ru: 'Лёгкий и отзывчивый под Omarchy — именно поэтому даже этот сайт оптимизирован так, чтобы плавно летать без лагов на скромном железе.',
      en: 'Snappy and minimal on Omarchy — which is also why this site is tuned to stay silky smooth even on modest hardware.',
    },
    tags: ['Omarchy', 'Linux', 'Portable'],
    image: './devices/laptop.webp',
  },
  {
    id: 'home-server',
    category: 'device',
    icon: 'server',
    name: 'Mini PC Server',
    subtitle: { ru: 'Intel Celeron J1900 · 24/7', en: 'Intel Celeron J1900 · 24/7' },
    role: { ru: 'Тихий домашний сервер', en: 'Quiet home server' },
    badge: { ru: 'Сервер', en: 'Home Server' },
    specs: [
      { label: { ru: 'Процессор', en: 'CPU' }, value: 'Intel Celeron J1900' },
      { label: { ru: 'ОЗУ', en: 'RAM' }, value: '8 GB DDR3L' },
      { label: { ru: 'Диск', en: 'Storage' }, value: '512 GB HDD' },
    ],
    details: {
      ru: 'Экономичная коробка, которая крутит локальные сервисы, хранит файлы и спокойно живёт в фоне 24/7 с минимальным энергопотреблением.',
      en: 'Power-sipping box running local services, storing files, and quietly staying up 24/7.',
    },
    tags: ['Self-hosted', 'J1900', '24/7'],
    image: './devices/home-server.webp',
  },
  {
    id: 'orange-pi',
    category: 'device',
    icon: 'circuit',
    name: 'Orange Pi Zero 2 W',
    subtitle: { ru: '4 GB RAM · 64 GB SD', en: '4 GB RAM · 64 GB SD' },
    role: { ru: 'Тесты и микро-сервер умного дома', en: 'Lab node & smart-home micro-server' },
    badge: { ru: 'Умный дом', en: 'Smart Home' },
    specs: [
      { label: { ru: 'Плата', en: 'Board' }, value: 'Orange Pi Zero 2 W' },
      { label: { ru: 'ОЗУ', en: 'RAM' }, value: '4 GB' },
      { label: { ru: 'Память', en: 'Storage' }, value: '64 GB SD Card' },
    ],
    details: {
      ru: 'Карманный ARM-узел для экспериментов, локальной памяти AI-агентов, мостов умного дома (включая OpenRGB ↔ Tuya) и быстрых прототипов без лишнего шума.',
      en: 'Pocket-sized ARM node for experiments, local AI memory, smart-home bridges (incl. OpenRGB ↔ Tuya), and quiet prototyping.',
    },
    tags: ['ARM64', 'Smart Home', 'OpenRGB'],
    image: './devices/orange-pi.webp',
    featured: true,
  },
  {
    id: 'phone',
    category: 'device',
    icon: 'smartphone',
    name: 'Oppo K13 Turbo Pro',
    subtitle: { ru: 'ColorOS 17 · 12/256 GB', en: 'ColorOS 17 · 12/256 GB' },
    role: { ru: 'Повседневный смартфон и мобильный гейминг', en: 'Daily phone & mobile gaming' },
    badge: { ru: 'Смартфон', en: 'Phone' },
    specs: [
      { label: { ru: 'Система', en: 'OS' }, value: 'ColorOS 17 (Android 17)' },
      { label: { ru: 'Процессор', en: 'SoC' }, value: 'Snapdragon 8s Gen 4 (SM8735, до 3.21 ГГц)' },
      { label: { ru: 'ОЗУ / ПЗУ', en: 'RAM / ROM' }, value: '12 GB LPDDR5X / 256 GB UFS 4.0' },
      { label: { ru: 'Дисплей', en: 'Display' }, value: '6.8" AMOLED, 2800×1280, 120 Гц, 1600 нит' },
      { label: { ru: 'Аккумулятор', en: 'Battery' }, value: '7000 мА·ч (ном. 6830 мА·ч)' },
      { label: { ru: 'Охлаждение', en: 'Cooling' }, value: 'Активный кулер (~18 000 об/мин) + VC' },
      { label: { ru: 'Камеры', en: 'Cameras' }, value: '50 МП OIS + 2 МП · фронт 16 МП (4K 60fps)' },
    ],
    details: {
      ru: 'Основной смартфон для связи, тестов мобильной вёрстки и каток в PUBG Mobile и Mobile Legends. Связка Snapdragon 8s Gen 4, активного кулера и батареи на 7000 мА·ч держит стабильный FPS без перегрева.',
      en: 'Daily driver for comms, responsive UI checks, PUBG Mobile & Mobile Legends. Snapdragon 8s Gen 4 paired with an active cooling fan and a 7000 mAh battery keeps sustained performance cool.',
    },
    tags: ['Android 17', 'ColorOS 17', 'Snapdragon 8s Gen 4', '7000 mAh', 'AMOLED 120Hz'],
    image: './devices/phone.webp',
    easterEgg: 'phone3d',
  },
  {
    id: 'printer',
    category: 'device',
    icon: 'printer',
    name: 'Two Trees Sapphire Pro',
    subtitle: { ru: 'CoreXY · 3D-принтер', en: 'CoreXY · 3D Printer' },
    role: { ru: 'Кастомные детали, корпуса и моды', en: 'Custom parts, enclosures & printer mods' },
    badge: { ru: '3D-принтер', en: '3D Printer' },
    specs: [
      { label: { ru: 'Кинематика', en: 'Kinematics' }, value: 'CoreXY' },
      { label: { ru: 'Модель', en: 'Model' }, value: 'Two Trees Sapphire Pro' },
    ],
    details: {
      ru: 'Площадка для бесконечного апгрейда: проектирую свои головы под TZ-V6 + Orbiter v2.0, кронштейны и простые функциональные модели на заказ.',
      en: 'Playground for constant upgrades: designing custom toolheads (TZ-V6 + Orbiter v2.0), brackets, and functional parts on commission.',
    },
    tags: ['CoreXY', '3D Printing', 'CAD'],
    image: './devices/printer.webp',
  },
  {
    id: 'alice',
    category: 'device',
    icon: 'speaker',
    name: 'Яндекс Станция Алиса Мини 3',
    subtitle: { ru: 'Кастомная прошивка · Lab', en: 'Custom Firmware · Lab' },
    role: { ru: 'Подопытная колонка под кастом и голос', en: 'Voice lab & custom firmware target' },
    badge: { ru: 'Firmware Lab', en: 'Firmware Lab' },
    specs: [
      { label: { ru: 'Устройство', en: 'Device' }, value: 'Yandex Station Mini 3' },
      { label: { ru: 'Фокус', en: 'Focus' }, value: 'Custom firmware & voice stack' },
    ],
    details: {
      ru: 'Один из главных личных проектов: разбираю внутренности, собираю кастомные сценарии и связываю колонку со своими локальными сервисами. Кнопка ниже открывает симуляцию консоли.',
      en: 'One of my flagship pet projects: digging under the hood, crafting custom behavior, and wiring the speaker into local services. The button below opens the simulated console.',
    },
    tags: ['Firmware', 'Voice', 'DIY'],
    image: './devices/alice.webp',
    easterEgg: 'alice',
    featured: true,
  },

  // PERIPHERALS (5)
  {
    id: 'keyboard',
    category: 'peripheral',
    icon: 'keyboard',
    name: 'Ajazz AJ820 DIY RGB',
    subtitle: { ru: 'Белая механика · DIY RGB', en: 'White Mechanical · DIY RGB' },
    role: { ru: 'Вдохновение для RGB-переключателя на сайте', en: 'Inspiration for the site’s RGB switcher' },
    badge: { ru: 'Клавиатура', en: 'Keyboard' },
    specs: [
      { label: { ru: 'Модель', en: 'Model' }, value: 'Ajazz AJ820 DIY RGB' },
      { label: { ru: 'Тип', en: 'Type' }, value: 'Compact Mechanical RGB' },
    ],
    details: {
      ru: 'Подсветка акцентов в шапке этого сайта — прямая отсылка к AJ820 DIY RGB. Можешь включить режим AJ820 RGB и наблюдать плавный цикл.',
      en: 'The accent switcher in the top bar is a direct nod to this AJ820 DIY RGB. Toggle AJ820 RGB mode to cycle the whole site smoothly.',
    },
    tags: ['Mechanical', 'RGB', 'DIY'],
    image: './devices/keyboard.webp',
    easterEgg: 'rgb',
  },
  {
    id: 'mouse',
    category: 'peripheral',
    icon: 'mouse',
    name: 'Ajazz AJ159 Apex',
    subtitle: { ru: 'Лёгкая беспроводная мышь', en: 'Lightweight wireless mouse' },
    role: { ru: 'Точность в шутерах и работе', en: 'Precision for games & CAD' },
    badge: { ru: 'Мышь', en: 'Mouse' },
    specs: [{ label: { ru: 'Модель', en: 'Model' }, value: 'Ajazz AJ159 Apex' }],
    details: {
      ru: 'Удобно сидит и в Rob Run, и при мелких правках в CAD / интерфейсах.',
      en: 'Feels right at home both in Rob Run and fine-detail CAD/UI tweaks.',
    },
    tags: ['Wireless', 'Gaming', 'Ajazz'],
    image: './devices/mouse.webp',
  },
  {
    id: 'mic',
    category: 'peripheral',
    icon: 'mic',
    name: 'Envonix USB',
    subtitle: { ru: 'Белый конденсаторный · RGB', en: 'White Condenser · RGB' },
    role: { ru: 'Войс в играх, созвонах и с AI', en: 'Voice for games, calls & AI' },
    badge: { ru: 'Микрофон', en: 'Mic' },
    specs: [
      { label: { ru: 'Модель', en: 'Model' }, value: 'Envonix USB (White RGB)' },
      { label: { ru: 'Подключение', en: 'Interface' }, value: 'USB' },
    ],
    details: {
      ru: 'Белый конденсаторный USB-микрофон с поп-фильтром и RGB-подсветкой — без заморочек воткнул и поехал для дискорда, созвонов и голосового ввода.',
      en: 'White RGB USB condenser microphone with pop filter — plug-and-play clarity for Discord, calls, and voice input.',
    },
    tags: ['USB', 'Audio'],
    image: './devices/mic.webp',
  },
  {
    id: 'camera',
    category: 'peripheral',
    icon: 'camera',
    name: 'Microsoft LifeCam HD-3000',
    subtitle: { ru: 'HD веб-камера', en: 'HD Webcam' },
    role: { ru: 'Созвоны и рабочие тесты', en: 'Calls & quick desk tests' },
    badge: { ru: 'Камера', en: 'Camera' },
    specs: [{ label: { ru: 'Модель', en: 'Model' }, value: 'Microsoft LifeCam HD-3000' }],
    details: {
      ru: 'Простая и надёжная рабочая веб-камера, когда нужно показаться или снять прототип со стола.',
      en: 'Reliable webcam whenever a call or quick tabletop demo is needed.',
    },
    tags: ['Video', 'USB'],
    image: './devices/camera.webp',
  },
  {
    id: 'buds',
    category: 'peripheral',
    icon: 'headphones',
    name: 'Samsung Galaxy Buds2 Pro',
    subtitle: { ru: 'TWS · Музыка и кодинг', en: 'TWS · Music & coding' },
    role: { ru: 'Саундтрек к ночному терминалу', en: 'Soundtrack for late-night terminal sessions' },
    badge: { ru: 'Наушники', en: 'Audio' },
    specs: [{ label: { ru: 'Модель', en: 'Model' }, value: 'Samsung Galaxy Buds2 Pro' }],
    details: {
      ru: 'Любимая пара для музыки на фоне, дороги, каток с телефона и глубокого фокуса в коде.',
      en: 'Go-to earbuds for background music, mobile gaming, and deep coding focus.',
    },
    tags: ['TWS', 'ANC', 'Music'],
    image: './devices/buds.webp',
  },

  // AI AGENTS (6)
  {
    id: 'antigravity',
    category: 'ai',
    icon: 'sparkles',
    name: 'Google Antigravity',
    subtitle: { ru: 'Агентная IDE и воркфлоу', en: 'Agentic IDE & workflows' },
    role: { ru: 'Многошаговые задачи, MCP, CAD и UI', en: 'Multi-step tasks, MCP, CAD & UI' },
    badge: { ru: 'AI Agent', en: 'AI Agent' },
    specs: [
      { label: { ru: 'Тип', en: 'Type' }, value: 'Agentic Workspace' },
      { label: { ru: 'Сайт', en: 'Website' }, value: 'antigravity.google' },
    ],
    details: {
      ru: 'Использую для крупных сборок, работы с браузером, MCP-инструментами, 3D-моделирования и визуальной полировки интерфейсов.',
      en: 'Used for big builds, browser checks, MCP toolchains, 3D CAD automation, and UI polish.',
    },
    tags: ['Agent', 'MCP', 'IDE'],
    url: 'https://antigravity.google/',
    image: './logos/antigravity.svg',
    brandColor: '#59D5EC',
    featured: true,
  },
  {
    id: 'chatgpt',
    category: 'ai',
    icon: 'bot',
    name: 'ChatGPT Desktop',
    subtitle: { ru: 'Десктопный ассистент', en: 'Desktop assistant' },
    role: { ru: 'Брейншторм, разбор багов и тексты', en: 'Brainstorming, debugging & writing' },
    badge: { ru: 'AI Assistant', en: 'AI Assistant' },
    specs: [
      { label: { ru: 'Тип', en: 'Type' }, value: 'Desktop Client' },
      { label: { ru: 'Сайт', en: 'Website' }, value: 'chatgpt.com' },
    ],
    details: {
      ru: 'Всегда под рукой для быстрой проверки идей, ресёрча, формулировки ТЗ и сложных архитектурных вопросов.',
      en: 'Always on standby for quick sanity checks, research, specs, and architecture discussions.',
    },
    tags: ['Desktop', 'Chat', 'Research'],
    url: 'https://chatgpt.com/ru-RU/download/',
    image: './logos/chatgpt.svg',
    brandColor: '#65D6A0',
  },
  {
    id: 'dsh',
    category: 'ai',
    icon: 'terminal',
    name: 'DSH (DeepSeek Harness)',
    subtitle: { ru: 'DeepSeek Harness', en: 'DeepSeek Harness' },
    role: { ru: 'Глубокий код, скиллы и MCP-плагины', en: 'Deep coding, skills & MCP plugins' },
    badge: { ru: 'AI Harness', en: 'AI Harness' },
    specs: [
      { label: { ru: 'Тип', en: 'Type' }, value: 'Agent Harness' },
      { label: { ru: 'Сайт', en: 'Website' }, value: 'deepseek.com/en/harness' },
    ],
    details: {
      ru: 'Отлично дополняет стек в сложных инженерных задачах, локальных бандлах и проверках с кастомными скиллами.',
      en: 'Pairs nicely with the rest of the stack on heavy engineering workflows, local bundles, and custom skills.',
    },
    tags: ['DeepSeek', 'Harness', 'MCP'],
    url: 'https://www.deepseek.com/en/harness/',
    image: './logos/deepseek-color.svg',
    brandColor: '#4D9BFF',
  },
  {
    id: 'astra',
    category: 'ai',
    icon: 'zap',
    name: 'Astra AI Assistant',
    subtitle: { ru: 'knice.tech · Ассистент и плагины', en: 'knice.tech · Assistant & plugins' },
    role: { ru: 'Локальная автоматизация и плагин-воркшоп', en: 'Local automation & plugin workshop' },
    badge: { ru: 'AI Assistant', en: 'AI Assistant' },
    specs: [
      { label: { ru: 'Тип', en: 'Type' }, value: 'Assistant + Plugins' },
      { label: { ru: 'Сайт', en: 'Website' }, value: 'knice.tech' },
    ],
    details: {
      ru: 'Гибкая платформа, под которую пишу и тестирую свои плагины, автоматизации и интеграции с играми и памятью.',
      en: 'Flexible assistant platform where I build and test custom plugins, automations, and shared-memory hooks.',
    },
    tags: ['Plugins', 'Automation', 'Assistant'],
    url: 'https://knice.tech/',
    image: './logos/astra.png',
    brandColor: '#F08FBE',
  },
  {
    id: 'opencode',
    category: 'ai',
    icon: 'code',
    name: 'OpenCode',
    subtitle: { ru: 'Open-source код-агент', en: 'Open-source coding agent' },
    role: { ru: 'Терминальное ревью и быстрый рефакторинг', en: 'Terminal review & fast refactors' },
    badge: { ru: 'Open Source', en: 'Open Source' },
    specs: [
      { label: { ru: 'Тип', en: 'Type' }, value: 'CLI / Open-source Agent' },
      { label: { ru: 'Сайт', en: 'Website' }, value: 'opencode.ai' },
    ],
    details: {
      ru: 'Быстрый CLI-напарник прямо в терминале — удобен для код-ревью, точечных правок и работы по open-source духу.',
      en: 'Fast terminal-first sidekick for code reviews, surgical edits, and open-source workflows.',
    },
    tags: ['CLI', 'OSS', 'Review'],
    url: 'https://opencode.ai/',
    image: './logos/opencode.png',
    brandColor: '#F5BA62',
  },
  {
    id: 'zcode',
    category: 'ai',
    icon: 'layers',
    name: 'ZCode',
    subtitle: { ru: 'zcode.z.ai · AI Coding Workspace', en: 'zcode.z.ai · AI Coding Workspace' },
    role: { ru: 'Параллельные задачи и долгие сессии', en: 'Parallel tasks & long dev sessions' },
    badge: { ru: 'AI Workspace', en: 'AI Workspace' },
    specs: [
      { label: { ru: 'Тип', en: 'Type' }, value: 'Coding Agent' },
      { label: { ru: 'Сайт', en: 'Website' }, value: 'zcode.z.ai/en' },
    ],
    details: {
      ru: 'Выручает, когда нужно вести несколько потоков сразу или продолжить проект после лимита в другом клиенте.',
      en: 'Keeps momentum going across parallel threads and handoffs when another client hits rate limits.',
    },
    tags: ['Workspace', 'Parallel', 'Agent'],
    url: 'https://zcode.z.ai/en',
    image: './logos/zcode.png',
    brandColor: '#9B7CFF',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'alice-mini-3',
    category: 'hardware',
    title: {
      ru: 'Кастомная прошивка для Яндекс Станции Алиса Мини 3',
      en: 'Custom Firmware for Yandex Station Mini 3',
    },
    summary: {
      ru: 'Доработка колонки под свои сценарии, локальные сервисы и голосовой стек.',
      en: 'Customizing the smart speaker for local services, scripts, and voice experiments.',
    },
    description: {
      ru: 'Исследую архитектуру и аудио-потоки Алисы Мини 3, делаю кастомные сценарии и пробую подружить её с локальными сервисами на Orange Pi Zero 2 W — без лишних ограничений.',
      en: 'Exploring the architecture and audio pipelines of Station Mini 3, building custom behaviors, and connecting it to local services hosted on Orange Pi Zero 2 W.',
    },
    status: { ru: 'В активном R&D', en: 'Active R&D' },
    year: '2026',
    stack: ['Linux', 'Firmware', 'Audio', 'Orange Pi'],
    highlights: {
      ru: [
        'Разбор системной структуры и аудио-маршрутов колонки',
        'Подготовка изолированных сценариев без поломки базы',
        'Связка с локальной инфраструктурой умного дома',
      ],
      en: [
        'Mapped system internals and speaker audio routing',
        'Safe isolated experiments preserving rollback paths',
        'Integration planning with local smart-home services',
      ],
    },
    easterEgg: 'alice',
  },
  {
    id: 'macos-linux-ports',
    category: 'linux-ai',
    title: {
      ru: 'Портирование софта с macOS на Linux и QoL-утилиты',
      en: 'macOS → Linux App Ports & PC QoL Tools',
    },
    summary: {
      ru: 'Переношу удобные приложения на Linux и пишу свои утилиты для комфортной работы за ПК.',
      en: 'Bringing handy macOS apps to Linux and crafting small quality-of-life desktop utilities.',
    },
    description: {
      ru: 'Когда нужной программы нет под Arch Linux или хочется удобнее организовать рабочий процесс — разбираю зависимости, адаптирую под Linux и дорабатываю под себя или заказчика.',
      en: 'Whenever a favorite tool lacks a Linux build or a workflow feels clunky on Arch, I unpack dependencies, adapt platform hooks, and polish it for daily use or clients.',
    },
    status: { ru: 'Для себя и на заказ', en: 'Personal & Client' },
    year: '2025–2026',
    stack: ['Arch Linux', 'C/C++', 'Python', 'TypeScript'],
    highlights: {
      ru: [
        'Адаптация системных вызовов, путей и UI под Linux/KDE',
        'Свои мелкие скрипты и утилиты для ускорения повседневных задач',
        'Беру заказы на портирование отдельных утилит и проектов',
      ],
      en: [
        'Adapting system APIs, paths, and desktop hooks for Linux/KDE',
        'Custom scripts and micro-tools speeding up everyday PC tasks',
        'Available for targeted porting commissions',
      ],
    },
  },
  {
    id: 'orange-pi-smart-home',
    category: 'hardware',
    title: {
      ru: 'Умный дом и мост OpenRGB ↔ Tuya на Orange Pi',
      en: 'Orange Pi Smart Home & OpenRGB ↔ Tuya Bridge',
    },
    summary: {
      ru: 'Локальный микро-сервер для тестов, автоматизаций и синхронизации света без облака.',
      en: 'Local micro-server for tests, automation, and direct LAN lighting sync.',
    },
    description: {
      ru: 'На Orange Pi Zero 2 W крутится микро-сервер умного дома, тестовые стенды и собственный Python-сервис, который связывает OpenRGB и Tuya-лампы по протоколу sACN/E1.31 напрямую в домашней сети.',
      en: 'Orange Pi Zero 2 W runs local smart-home experiments and a Python bridge linking OpenRGB with Tuya lighting over sACN/E1.31 directly on the local network.',
    },
    status: { ru: 'Работает 24/7', en: 'Running 24/7' },
    year: '2026',
    stack: ['Orange Pi', 'Python', 'systemd', 'OpenRGB', 'sACN'],
    highlights: {
      ru: [
        'Синхронизация подсветки ПК и умной лампы в локальной сети',
        'Чистый systemd-сервис с минимальным потреблением ресурсов',
        'Полный отказ от обязательных облачных подписок',
      ],
      en: [
        'Real-time RGB sync between desktop and smart bulb on LAN',
        'Lightweight systemd service with tiny memory footprint',
        'Zero dependency on recurring cloud subscriptions',
      ],
    },
  },
  {
    id: 'sapphire-pro-3d',
    category: '3d',
    title: {
      ru: '3D-модели и кастомные головы для Sapphire Pro',
      en: '3D Models & Custom Sapphire Pro Toolheads',
    },
    summary: {
      ru: 'Проектирую параметрическую механику, кронштейны и direct-drive головы с печатью.',
      en: 'Parametric CAD mechanics, brackets, and direct-drive toolheads ready to print.',
    },
    description: {
      ru: 'Разрабатываю компактные узлы для своего Two Trees Sapphire Pro (включая кастомные головы под TZ-V6 2.0 + Orbiter v2.0 с воздуховодами 4010/5015), проверяю зазоры и пересечения в SolidCraft, а также делаю простые модели на заказ.',
      en: 'Designing compact toolheads for Two Trees Sapphire Pro (including TZ-V6 2.0 + Orbiter v2.0 builds with 4010/5015 ducts), checking clearances in SolidCraft, plus simple custom parts on commission.',
    },
    status: { ru: 'CAD + печать', en: 'CAD + Print' },
    year: '2026',
    stack: ['SolidCraft', 'Blender', 'Klipper', 'CoreXY', 'STL/STEP'],
    highlights: {
      ru: [
        'Проверка коллизий, хода по осям и допусков до печати',
        'Несколько итераций компактных голов с прямым экструдером',
        'Моделирование простых деталей и креплений под ключ',
      ],
      en: [
        'Clearance, travel, and tolerance audits before printing',
        'Multiple compact direct-drive toolhead iterations',
        'Practical custom brackets and enclosures on demand',
      ],
    },
  },
  {
    id: 'shared-ai-memory',
    category: 'linux-ai',
    title: {
      ru: 'Общая локальная память для 6 AI-агентов',
      en: 'Shared Local Memory for 6 AI Agents',
    },
    summary: {
      ru: 'Self-hosted граф знаний и передача проектов между агентами при лимитах.',
      en: 'Self-hosted knowledge graph and seamless project handoffs across 6 agents.',
    },
    description: {
      ru: 'Локальная система памяти и чекпоинтов с веб-дашбордом на Orange Pi: позволяет переносить проект между разными AI-клиентами (Antigravity, Codex, OpenCode, ZCode, DSH, Astra), сохраняя решения, контекст и историю.',
      en: 'Local memory and checkpoint system with a dashboard hosted on Orange Pi so projects hand off cleanly between multiple AI clients while preserving decisions, state, and history.',
    },
    status: { ru: 'В продакшене дома', en: 'Live locally' },
    year: '2026',
    stack: ['Python', 'SQLite', 'MCP', 'Embeddings', 'Orange Pi'],
    highlights: {
      ru: [
        'Поддержка 6 отдельных клиентов с правами доступа',
        'Визуальный граф связей, локальный гибридный поиск и бэкапы',
        'Продолжение задачи в другом агенте при исчерпании лимита',
      ],
      en: [
        'Six scoped agent identities with clean namespace rules',
        'Visual graph map, local hybrid search & verified backups',
        'Smooth handoffs whenever one agent hits a quota limit',
      ],
    },
  },
  {
    id: 'bots-and-sites',
    category: 'client',
    title: {
      ru: 'Telegram-боты и сайты на заказ',
      en: 'Custom Telegram Bots & Websites',
    },
    summary: {
      ru: 'Слоты под коммерческие и личные кейсы — от визиток до автоматизаций в TG.',
      en: 'Showcase slot for client and personal work — from bio sites to TG automation.',
    },
    description: {
      ru: 'Делаю современные сайты-визитки, лендинги, небольшие веб-сервисы и Telegram-ботов на Python. Этот блок специально оставлен с аккуратными слотами — сюда легко докинуть ссылки на свежие релизы и GitHub-репо.',
      en: 'Building sleek landing pages, portfolio sites, small web apps, and Python Telegram bots. Clean slot ready for dropping in fresh live URLs and GitHub repos anytime.',
    },
    status: { ru: 'Слот под ссылки', en: 'Links slot' },
    year: '2025–2026',
    stack: ['React', 'TypeScript', 'Tailwind', 'Python', 'aiogram'],
    highlights: {
      ru: [
        'Адаптивные сайты, которые шустро работают на телефонах и слабых ПК',
        'Боты с кнопками, заявками, уведомлениями и интеграциями',
        'Ссылка ведёт на GitHub — новые кейсы добавляются в src/data/profile.ts',
      ],
      en: [
        'Responsive sites tuned to stay fast on phones and modest laptops',
        'Bots with menus, order forms, alerts, and API hooks',
        'Edit src/data/profile.ts anytime to plug in live demo links',
      ],
    },
    link: 'https://github.com/Belnash3',
    linkLabel: { ru: 'Смотреть GitHub', en: 'View GitHub' },
  },
  {
    id: 'pc-arch-servers',
    category: 'hardware',
    title: {
      ru: 'Сборка ПК, Arch / Omarchy и домашние серверы',
      en: 'PC Builds, Arch / Omarchy & Home Servers',
    },
    summary: {
      ru: 'От подбора комплектующих и чистой установки ОС до VPN и 24/7 микро-серверов.',
      en: 'From picking parts and clean OS installs to VPNs and 24/7 home servers.',
    },
    description: {
      ru: 'Собираю и обслуживаю ПК, настраиваю Arch Linux, Omarchy и Windows, поднимаю личные VPN и домашние серверы на скромном железе вроде Celeron J1900 — чтобы всё было стабильно, тихо и без мусора.',
      en: 'Building and tuning PCs, installing Arch Linux, Omarchy, and Windows, and setting up private VPNs and low-power home servers like Celeron J1900 — clean, quiet, and reliable.',
    },
    status: { ru: 'Доступно к заказу', en: 'Available' },
    year: '2024–2026',
    stack: ['Arch Linux', 'Omarchy', 'Windows', 'VPN', 'Docker'],
    highlights: {
      ru: [
        'Подбор железа под реальный бюджет без переплат',
        'Чистая переустановка систем, драйверов и рабочих окружений',
        'Настройка защищённого доступа, SSH и автозапуска сервисов',
      ],
      en: [
        'Budget-smart hardware picking without wasted spend',
        'Clean OS installs, drivers, and tailored desktop setups',
        'Secure access, SSH, and systemd service automation',
      ],
    },
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    icon: 'globe',
    title: { ru: 'Сайты на заказ', en: 'Custom Websites' },
    description: {
      ru: 'Визитки, лендинги, портфолио и простые веб-приложения на React / TS.',
      en: 'Bio pages, landings, portfolios & lean web apps in React / TS.',
    },
    tag: { ru: 'Web', en: 'Web' },
  },
  {
    id: 'tg-bots',
    icon: 'bot',
    title: { ru: 'Telegram-боты', en: 'Telegram Bots' },
    description: {
      ru: 'Заявки, каталоги, модерация, уведомления и автоматизации под ключ.',
      en: 'Order bots, catalogs, alerts, and workflow automation.',
    },
    tag: { ru: 'Python', en: 'Python' },
  },
  {
    id: 'vpn',
    icon: 'shield',
    title: { ru: 'Настройка VPN', en: 'VPN Setup' },
    description: {
      ru: 'Поднятие и настройка личного VPN на сервере или роутере с клиентскими конфигами.',
      en: 'Private VPN setup with clean client configs and routing.',
    },
    tag: { ru: 'Network', en: 'Network' },
  },
  {
    id: 'servers',
    icon: 'server',
    title: { ru: 'Серверы, ПК и ноутбуки', en: 'Servers, PCs & Laptops' },
    description: {
      ru: 'Настройка домашних серверов, рабочих станций, оптимизация и обслуживание.',
      en: 'Home server setup, workstation tuning & maintenance.',
    },
    tag: { ru: 'Infra', en: 'Infra' },
  },
  {
    id: 'pc-build',
    icon: 'cpu',
    title: { ru: 'Сборка ПК', en: 'PC Building' },
    description: {
      ru: 'Подбор комплектующих, аккуратная сборка, кабель-менеджмент и проверка.',
      en: 'Parts selection, clean assembly, cable routing & stress checks.',
    },
    tag: { ru: 'Hardware', en: 'Hardware' },
  },
  {
    id: 'ai-agents',
    icon: 'sparkles',
    title: { ru: 'Настройка AI-агентов', en: 'AI Agent Setup' },
    description: {
      ru: 'Подключение MCP, скиллов, локальных сценариев и связок из нескольких агентов.',
      en: 'MCP servers, custom skills, local workflows & multi-agent setups.',
    },
    tag: { ru: 'AI', en: 'AI' },
  },
  {
    id: 'os-install',
    icon: 'hard-drive',
    title: { ru: 'Установка / переустановка ОС', en: 'OS Install & Reinstall' },
    description: {
      ru: 'Linux (Arch, Omarchy, Ubuntu) и Windows — чисто, с драйверами и нужным софтом.',
      en: 'Linux (Arch, Omarchy, Ubuntu) & Windows with drivers and clean setup.',
    },
    tag: { ru: 'OS', en: 'OS' },
  },
  {
    id: 'macos-ports',
    icon: 'terminal',
    title: { ru: 'Портирование macOS → Linux', en: 'macOS → Linux Porting' },
    description: {
      ru: 'Адаптация и сборка отдельных программ и утилит с macOS под Linux.',
      en: 'Adapting and packaging selected macOS apps and tools for Linux.',
    },
    tag: { ru: 'Porting', en: 'Porting' },
  },
  {
    id: 'custom-projects',
    icon: 'code',
    title: { ru: 'Простые и средние проекты', en: 'Small & Mid Projects' },
    description: {
      ru: 'Скрипты, парсеры, локальные утилиты, интеграции API и пет-проекты на заказ.',
      en: 'Scripts, scrapers, local utilities, API hooks & custom builds.',
    },
    tag: { ru: 'Dev', en: 'Dev' },
  },
  {
    id: '3d-models',
    icon: 'box',
    title: { ru: 'Простые 3D-модели', en: 'Simple 3D Models' },
    description: {
      ru: 'Крепления, корпуса, переходники и детали под 3D-печать в STL / STEP.',
      en: 'Brackets, enclosures, adapters & print-ready STL / STEP parts.',
    },
    tag: { ru: '3D / CAD', en: '3D / CAD' },
  },
  {
    id: 'tweak',
    icon: 'wrench',
    title: { ru: 'Улучшение удобства ПК', en: 'PC QoL Tweaks' },
    description: {
      ru: 'Горячие клавиши, скрипты, доводка интерфейса и ускорение повседневной работы.',
      en: 'Hotkeys, small tools, UI polish & workflow speedups.',
    },
    tag: { ru: 'QoL', en: 'QoL' },
  },
]

export const GAMES: GameItem[] = [
  {
    id: 'rob-run',
    title: 'Rob Run',
    platform: { ru: 'ПК · Steam', en: 'PC · Steam' },
    nickname: 'belnash',
    profileUrl: 'https://steamcommunity.com/id/belnash/',
    note: {
      ru: 'Просто играю для души — ничего любимого нет.',
      en: 'Just playing for fun — no favorites.',
    },
  },
  {
    id: 'pubg-mobile',
    title: 'PUBG Mobile',
    platform: { ru: 'Телефон · Oppo K13 Turbo Pro', en: 'Mobile · Oppo K13 Turbo Pro' },
    nickname: '『Belnash3』',
    gameId: '5711470873',
    copyValue: '5711470873',
    note: {
      ru: 'Любимое оружие по режимам — ниже. Кидай заявку по ID.',
      en: 'Favorite weapons by mode below. Add me by ID.',
    },
    loadouts: [
      {
        label: { ru: 'Метро (Metro)', en: 'Metro Royale' },
        items: ['MK14', 'Vector'],
      },
      {
        label: { ru: 'Классика', en: 'Classic' },
        items: ['M416', 'AUG', 'UMP'],
      },
    ],
  },
  {
    id: 'mlbb',
    title: 'Mobile Legends: Bang Bang',
    platform: { ru: 'Телефон · Oppo K13 Turbo Pro', en: 'Mobile · Oppo K13 Turbo Pro' },
    gameId: '1920634435 (6958)',
    copyValue: '1920634435 (6958)',
    note: {
      ru: 'Основные роли и любимые персонажи.',
      en: 'Main roles and favorite heroes.',
    },
    loadouts: [
      {
        label: { ru: 'Лес', en: 'Jungle' },
        items: ['Эймон (Aamon)'],
      },
      {
        label: { ru: 'Роум', en: 'Roam' },
        items: ['Ангела (Angela)'],
      },
    ],
  },
]

export function getContacts(): ContactItem[] {
  const list: ContactItem[] = [
    {
      id: 'telegram',
      label: 'Telegram',
      value: '@go_minetik',
      display: '@go_minetik',
      url: PROFILE.telegramUrl,
      copyValue: '@go_minetik',
      primary: true,
    },
    {
      id: 'max',
      label: 'MAX',
      value: 'max.ru',
      display: 'MAX · профиль',
      url: PROFILE.maxUrl,
      copyValue: PROFILE.maxUrl,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'Belnash3',
      display: 'github.com/Belnash3',
      url: PROFILE.githubUrl,
      copyValue: PROFILE.githubUrl,
    },
    {
      id: 'steam',
      label: 'Steam',
      value: 'belnash',
      display: 'steamcommunity.com/id/belnash',
      url: PROFILE.steamUrl,
      copyValue: PROFILE.steamUrl,
    },
    {
      id: 'discord',
      label: 'Discord',
      value: PROFILE.discordUsername,
      display: `${PROFILE.discordUsername} · ${PROFILE.discordId}`,
      url: `https://discord.com/users/${PROFILE.discordId}`,
      copyValue: PROFILE.discordId,
    },
    {
      id: 'email',
      label: 'Email',
      value: PROFILE.email,
      display: PROFILE.email,
      url: `mailto:${PROFILE.email}`,
      copyValue: PROFILE.email,
    },
  ]

  if (PROFILE.optional.epicGamesName) {
    list.push({
      id: 'epic',
      label: 'Epic Games',
      value: PROFILE.optional.epicGamesName,
      display: PROFILE.optional.epicGamesName,
      url: PROFILE.optional.epicGamesUrl || undefined,
      copyValue: PROFILE.optional.epicGamesName,
    })
  }

  return list
}
