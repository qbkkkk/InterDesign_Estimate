import type {
  Project,
  Supplier,
  Manufacturer,
  PriceListEntry,
  ResidentialComplex,
  Person,
  MaterialCategory,
  EstimateRow,
  ValidationIssue,
} from '@/types'

export const residentialComplexes: ResidentialComplex[] = [
  { id: 'rc1', name: 'ЖК «Файна Таун»', city: 'Житомир', developer: 'Файна Буд' },
  { id: 'rc2', name: 'ЖК «Комфорт Сіті»', city: 'Житомир' },
  { id: 'rc3', name: 'ЖК «Family Park»', city: 'Київ' },
  { id: 'rc4', name: 'ЖК «Простір»', city: 'Львів' },
  { id: 'rc5', name: 'ЖК «Березовий Гай»', city: 'Житомир' },
]

export const designers: Person[] = [
  { id: 'd1', name: 'Оксана Мельник', phone: '+380 67 123 4501' },
  { id: 'd2', name: 'Ігор Савчук', phone: '+380 67 123 4502' },
  { id: 'd3', name: 'Марина Ковальчук', phone: '+380 67 123 4503' },
]

export const constructors: Person[] = [
  { id: 'c1', name: 'Андрій Бондаренко', phone: '+380 67 555 1201' },
  { id: 'c2', name: 'Віталій Кравець', phone: '+380 67 555 1202' },
]

export const materialCategories: MaterialCategory[] = [
  { id: 'mc1', name: 'Плитка', unit: 'м²' },
  { id: 'mc2', name: 'Освітлення', unit: 'шт' },
  { id: 'mc3', name: 'Сантехніка', unit: 'шт' },
  { id: 'mc4', name: 'Фарба', unit: 'л' },
  { id: 'mc5', name: 'Підлогове покриття', unit: 'м²' },
  { id: 'mc6', name: 'Двері', unit: 'шт' },
  { id: 'mc7', name: 'Декор', unit: 'шт' },
]

export const objectTypes = ['Квартира', 'Будинок', 'Офіс', 'Комерція'] as const

// Seeded from Постачальники_Інтердизайн_1.xlsx
export const suppliers: Supplier[] = [
  { id: 's1', company: 'ТОВ "ВОЛЬТЕГА"', category: 'Люстри', brand: 'Vasmar', phone: '+380 50 262 2774', email: 'miroslava@m-group.com.ua', website: 'vasmar.ua', contactPerson: 'Мирослава Майтони', city: 'Харків' },
  { id: 's2', company: 'ТОВ "ТРЕЙД ЕЛЕКТРІКС"', category: 'Електрика', brand: 'Trade Electrics', phone: '+380 97 914 1516', email: 'trade.electrics.zt@gmail.com', city: 'Житомир', contactPerson: 'Менеджер Ганоль' },
  { id: 's3', company: 'ТОВ "УКРБУД-КОНТРАКТ"', category: 'Будівельні матеріали', brand: 'Укрбуд-Контракт', phone: '(0412) 36-05-92', email: 'opanasiuk-zt@ukr.net', website: 'ukrbud-kontrakt.com', contactPerson: 'Марія', city: 'Житомир' },
  { id: 's4', company: 'ПП "Леополісбуд"', category: 'Плитка', brand: 'Леокераміка', phone: '+380 98 538 7081', email: 'tseluiko.ruslana@leoceramika.com', website: 'leoceramika.com', contactPerson: 'Руслана', city: 'Житомир' },
  { id: 's5', company: 'ТОВ "Еліт Декор"', category: 'Декор', brand: 'Еліт Декор', phone: '+380 68 373 8888', email: 'info@elitedecor.com.ua', website: 'elitedecor.com.ua', contactPerson: 'Алла', city: 'Київ' },
  { id: 's6', company: 'ТОВ "Бутік Декору"', category: 'Декор', brand: 'Ampir', phone: '+380 67 447 3305', email: 'morgun@ampir.ua', website: 'ampir.ua', city: 'Київ' },
  { id: 's7', company: 'ФОП Басараб А. І.', category: 'Декор', brand: 'Studio Glass', phone: '+380 66 467 0015', email: 'sglass.sup10@gmail.com', website: 'studioglass.ua', contactPerson: 'Аня', city: 'Львів' },
  { id: 's8', company: 'ФОП Малішевська А. В.', category: 'Сантехніка', brand: 'Aquada', phone: '+380 96 177 7973', email: 'aquada.com.ua', contactPerson: 'Дмитро', city: 'Вінниця' },
  { id: 's9', company: 'ФОП Бондарчук В. І.', category: 'Сантехніка', brand: 'Aqua Plus', phone: '+380 67 506 0703', email: 'zmoderm@gmail.com', contactPerson: 'Вадим', city: 'Житомир' },
  { id: 's10', company: 'ФОП Бездєтко К. С.', category: 'Освітлення', brand: 'Atmolight', phone: '+380 98 522 8484', email: 'sales2@atmolight.com.ua', city: 'Харків' },
  { id: 's11', company: 'ФОП Янченко М. А.', category: 'Освітлення', brand: 'DiLight', phone: '+380 97 088 5555', email: 'dilight.com.ua@gmail.com', website: 'dilight.com.ua', city: 'Львів' },
  { id: 's12', company: 'ТОВ "ФАРБА СЕРВІС УКРАЇНА"', category: 'Фарба', brand: 'Tikkurila', phone: '+380 50 406 8651', email: 'info@farbaservice.com.ua', website: 'tikkurila-shop.com.ua', city: 'Київ' },
  { id: 's13', company: 'ФОП Очеповський І. Є.', category: 'Фарба', brand: 'Benjamin Moore', phone: '+380 67 506 5754', email: 'ochepovskiy@ukr.net', website: 'benjaminmooreukraine.com', contactPerson: 'Віктор', city: 'Львів' },
  { id: 's14', company: 'ТОВ Айбуд Сервіс', category: 'Будівельні матеріали', brand: 'Айбуд Сервіс', phone: '+380 98 833 3910', email: 'vadimlacky99@gmail.com', website: 'ibud.ua', contactPerson: 'Вадим', city: 'Житомир' },
  { id: 's15', company: 'ФОП Лазарев С. О.', category: 'Пластикові вікна', brand: 'En Save', phone: '+380 63 175 1820', email: 'ensave@ukr.net', website: 'okna.ua', contactPerson: 'Сергій', city: 'Житомир' },
  { id: 's16', company: 'ТОВ Укркомпозит', category: 'Сантехніка', brand: 'Miraggio', phone: '+380 67 559 3326', email: 'info@miraggio.ua', website: 'miraggio.ua', city: 'Київ' },
]

export const supplierCategories = [
  'Плитка',
  'Освітлення',
  'Меблі',
  'Сантехніка',
  'Фарба',
  'Підлогове покриття',
  'Двері',
  'Декор',
  'Аксесуари',
  'Будівельні матеріали',
  'Електрика',
  'Пластикові вікна',
]

export const manufacturers: Manufacturer[] = [
  { id: 'm1', name: 'Vasmar', country: 'Україна', category: 'Освітлення', website: 'vasmar.ua', showroomCity: 'Харків', priceSegment: 'Середній', warranty: '2 роки', leadTime: '10-14 днів' },
  { id: 'm2', name: 'Tikkurila', country: 'Фінляндія', category: 'Фарба', website: 'tikkurila.com', showroomCity: 'Київ', priceSegment: 'Преміум', warranty: '1 рік', leadTime: '5-7 днів' },
  { id: 'm3', name: 'Leoceramika', country: 'Україна', category: 'Плитка', website: 'leoceramika.com', showroomCity: 'Житомир', priceSegment: 'Середній', warranty: '2 роки', leadTime: '7 днів' },
  { id: 'm4', name: 'Miraggio', country: 'Україна', category: 'Сантехніка', website: 'miraggio.ua', showroomCity: 'Київ', priceSegment: 'Люкс', warranty: '5 років', leadTime: '14-21 день' },
  { id: 'm5', name: 'Atmolight', country: 'Україна', category: 'Освітлення', website: 'atmolight.com.ua', showroomCity: 'Харків', priceSegment: 'Середній', warranty: '2 роки', leadTime: '10 днів' },
  { id: 'm6', name: 'Benjamin Moore', country: 'США', category: 'Фарба', website: 'benjaminmooreukraine.com', showroomCity: 'Львів', priceSegment: 'Преміум', warranty: '1 рік', leadTime: '10-14 днів' },
]

export const priceLists: PriceListEntry[] = [
  { id: 'pl1', name: 'Стандарт 2026', date: '2026-01-15', version: '3.2', description: 'Базовий прайс на матеріали та роботи', active: true, itemCount: 842 },
  { id: 'pl2', name: 'Преміум колекція', date: '2025-11-02', version: '1.4', description: 'Розширений прайс для преміум-проєктів', active: false, itemCount: 356 },
  { id: 'pl3', name: 'Індивідуальний — Файна Таун', date: '2026-03-20', version: '1.0', description: 'Кастомний прайс під ЖК «Файна Таун»', active: false, itemCount: 128 },
]

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Апартаменти Ковальчук',
    residentialComplex: 'ЖК «Файна Таун»',
    client: 'Родина Ковальчук',
    clientPhone: '+380 67 234 5678',
    designer: 'Оксана Мельник',
    constructor: 'Андрій Бондаренко',
    objectType: 'Квартира',
    area: 78,
    status: 'В роботі',
    createdAt: '2026-04-02',
    estimateTotal: 1284500,
    filesUploaded: 4,
    priceList: 'Преміум',
  },
  {
    id: 'p2',
    name: 'Будинок на Березовому Гаю',
    residentialComplex: 'ЖК «Березовий Гай»',
    client: 'Дмитро Савін',
    clientPhone: '+380 67 987 6543',
    designer: 'Ігор Савчук',
    constructor: 'Віталій Кравець',
    objectType: 'Будинок',
    area: 210,
    status: 'Новий',
    createdAt: '2026-06-18',
    estimateTotal: 0,
    filesUploaded: 1,
    priceList: 'Індивідуальний',
  },
  {
    id: 'p3',
    name: 'Офіс IT-компанії "Кодар"',
    residentialComplex: '—',
    client: 'ТОВ "Кодар"',
    clientPhone: '+380 44 123 9900',
    designer: 'Марина Ковальчук',
    constructor: 'Андрій Бондаренко',
    objectType: 'Офіс',
    area: 340,
    status: 'Завершено',
    createdAt: '2026-01-10',
    estimateTotal: 4218900,
    filesUploaded: 6,
    priceList: 'Стандарт',
  },
  {
    id: 'p4',
    name: 'Апартаменти Family Park',
    residentialComplex: 'ЖК «Family Park»',
    client: 'Наталія Гриценко',
    clientPhone: '+380 63 445 2211',
    designer: 'Оксана Мельник',
    constructor: 'Віталій Кравець',
    objectType: 'Квартира',
    area: 95,
    status: 'В роботі',
    createdAt: '2026-05-27',
    estimateTotal: 892300,
    filesUploaded: 3,
    priceList: 'Стандарт',
  },
]

export const estimateRows: EstimateRow[] = [
  { id: 'e1', work: 'Демонтаж старого покриття', material: '—', quantity: 78, unit: 'м²', price: 120, category: 'Демонтаж' },
  { id: 'e2', work: 'Укладання плитки', material: 'Leoceramika Grafito', quantity: 34, unit: 'м²', price: 1450, category: 'Плитка' },
  { id: 'e3', work: 'Монтаж освітлення', material: 'Atmolight Orbit', quantity: 12, unit: 'шт', price: 2100, category: 'Освітлення' },
  { id: 'e4', work: 'Фарбування стін', material: 'Tikkurila Joker', quantity: 210, unit: 'м²', price: 340, category: 'Фарба' },
  { id: 'e5', work: 'Встановлення сантехніки', material: 'Miraggio Bocca', quantity: 3, unit: 'компл', price: 18900, category: 'Сантехніка' },
]

export const validationIssues: ValidationIssue[] = [
  { id: 'v1', type: 'Відсутня ціна', severity: 'error', message: 'Для позиції "Плінтус декоративний" не вказано ціну', location: 'Матеріали, рядок 14' },
  { id: 'v2', type: 'Дублікат позиції', severity: 'warning', message: 'Позиція "Змішувач Miraggio Bocca" зустрічається двічі', location: 'Меблі, рядки 8 та 22' },
  { id: 'v3', type: 'Невідомий виробник', severity: 'warning', message: 'Виробник "NoName Ceramics" відсутній у довіднику', location: 'Матеріали, рядок 31' },
  { id: 'v4', type: 'Відсутній матеріал', severity: 'error', message: 'До роботи "Укладання підлоги" не прикріплено матеріал', location: 'Кошторис, рядок 5' },
]
