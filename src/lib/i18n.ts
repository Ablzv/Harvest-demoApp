export type Lang = "uz" | "ru" | "en";
export type Theme = "dark" | "light";
export type Tab = "market" | "farms" | "cart" | "orders";

export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: "uz", label: "UZ", name: "O'zbekcha" },
  { id: "ru", label: "RU", name: "Русский" },
  { id: "en", label: "EN", name: "English" },
];

import type { ProductId } from "./data";

export type Dict = {
  siteUrl: string;
  meta: { title: string; description: string };
  demoBadge: string;
  back: string;
  tabs: { market: string; farms: string; cart: string; orders: string };
  market: {
    title: string;
    lead: string;
    live: string;
    searchLabel: string;
    searchPh: string;
    categories: { all: string; veg: string; greens: string; fruit: string };
    farmFilter: string;
    allFarms: string;
    add: string;
    inCart: string;
    stock: string;
    noResults: string;
    perKg: string;
    kg: string;
    sum: string;
  };
  farms: {
    title: string;
    lead: string;
    rating: string;
    stock: string;
    add: string;
    produceTitle: string;
  };
  cart: {
    title: string;
    empty: string;
    emptyHint: string;
    clear: string;
    items: string;
    subtotal: string;
    commission: string;
    total: string;
    window: string;
    windows: [string, string, string];
    checkout: string;
    remove: string;
    qty: string;
    formTitle: string;
    farm: string;
    produce: string;
    name: string;
    namePh: string;
    card: string;
    cardPh: string;
    phone: string;
    phonePh: string;
    address: string;
    addressPh: string;
    country: string;
    mapTitle: string;
    mapHint: string;
    locate: string;
    mapOpen: string;
    lookup: string;
    geoError: string;
    validation: string;
    confirm: string;
    backToCart: string;
    toMarket: string;
    note: string;
    sum: string;
    kg: string;
  };
  success: {
    title: string;
    desc: string;
    orderNo: string;
    window: string;
    total: string;
    market: string;
    orders: string;
  };
  orders: {
    title: string;
    lead: string;
    empty: string;
    emptyHint: string;
    orderNo: string;
    statuses: [string, string, string, string];
    items: string;
    total: string;
    window: string;
    note: string;
    live: string;
    sum: string;
  };
  toast: { added: string; placed: string };
  showcase: {
    eyebrow: string;
    hint: string;
    close: string;
    back: string;
    prev: string;
    next: string;
    infoTitle: string;
    farm: string;
    distance: string;
    rating: string;
    price: string;
    stock: string;
    cta: string;
    order: string;
  };
  produce: Record<ProductId, { name: string; unit: string }>;
  a11y: {
    lang: string;
    tabs: string;
    themeToLight: string;
    themeToDark: string;
    cart: string;
    demo: string;
  };
};

const uz: Dict = {
  siteUrl: "https://harvest-theta-fawn.vercel.app",
  meta: {
    title: "Harvest — Bozor (demo)",
    description:
      "Harvest demo: fermerlar bugungi hosilini bir joyda ko'rsatadi. Savatga qo'shing, yetkazish oynasini tanlang va buyurtma bering.",
  },
  demoBadge: "demo",
  back: "Asosiy sahifa",
  tabs: { market: "Bozor", farms: "Fermerlar", cart: "Savat", orders: "Buyurtmalar" },
  market: {
    title: "Bugungi bozor",
    lead: "Fermerlar bugungi hosilini shu yerga qo'yadi. Savatga qo'shing, yetkazish oynasini tanlang — hosil ertalab 06:00 da yig'ila boshlaydi.",
    live: "jonli demo",
    searchLabel: "Qidiruv",
    searchPh: "Masalan, pomidor",
    categories: { all: "Barchasi", veg: "Sabzavot", greens: "Ko'kat", fruit: "Meva" },
    farmFilter: "Ferma",
    allFarms: "Barcha fermerlar",
    add: "Savatga qo'shish",
    inCart: "Savatda",
    stock: "qoldiq",
    noResults: "Bu so'rov bo'yicha mahsulot topilmadi.",
    perKg: "so'm/kg",
    kg: "kg",
    sum: "so'm",
  },
  farms: {
    title: "Fermerlar",
    lead: "Har bir fermer o'z hosilini o'zi narxlaydi. Bugungi qoldiq va masofani ko'rib, to'g'ridan-to'g'ri savatga qo'shing.",
    rating: "reyting",
    stock: "Bugungi qoldiq",
    add: "Savatga qo'shish",
    produceTitle: "Bugungi hosil",
  },
  cart: {
    title: "Savat",
    empty: "Savat hozircha bo'sh.",
    emptyHint: "Bozordan mahsulot tanlang — narx va qoldiq bir joyda.",
    clear: "Tozalash",
    items: "mahsulot",
    subtotal: "Mahsulotlar",
    commission: "Xizmat haqi · 4%",
    total: "Jami",
    window: "Yetkazish oynasi",
    windows: ["06:00 – 08:00", "08:00 – 10:00", "10:00 – 12:00"],
    checkout: "Buyurtmani tasdiqlash",
    remove: "O'chirish",
    qty: "Miqdor",
    formTitle: "Buyurtma ma'lumotlari",
    farm: "Yaqin ferma",
    produce: "Sabzavot yoki meva",
    name: "Ism, familiya",
    namePh: "Masalan, Doniyor Abdurazzoqov",
    card: "Karta raqami",
    cardPh: "8600 0000 0000 0000",
    phone: "Telefon raqami",
    phonePh: "+998 90 123 45 67",
    address: "Manzil",
    addressPh: "Ko'cha, uy, kirish",
    country: "Davlat",
    mapTitle: "Manzilni xaritada belgilang",
    mapHint:
      "Xaritaga bosing — manzil o'zi to'ldiriladi. Kvartira yoki kirishni qo'shib qo'yishingiz mumkin.",
    locate: "Mening joylashuvim",
    mapOpen: "Yandex Maps'da ochish",
    lookup: "Manzil qidirilmoqda…",
    geoError: "Manzilni aniqlab bo'lmadi — qo'lda yozing.",
    validation: "Iltimos, barcha maydonlarni to'g'ri to'ldiring.",
    confirm: "Buyurtma berish",
    backToCart: "Savatga qaytish",
    toMarket: "Bozorga qaytish",
    note: "Demo: savat brauzerda saqlanadi · to'lov olinmaydi",
    sum: "so'm",
    kg: "kg",
  },
  success: {
    title: "Buyurtma qabul qilindi",
    desc: "Bu demo buyurtma: haqiqiy to'lov olinmadi va ma'lumot serverga yuborilmadi. Fermer ertalab hosilni yig'ib, sizga yetkazadi.",
    orderNo: "Buyurtma raqami",
    window: "Yetkazish oynasi",
    total: "Jami summa",
    market: "Bozorga qaytish",
    orders: "Buyurtmalarim",
  },
  orders: {
    title: "Buyurtmalar",
    lead: "Har bir buyurtma holati jonli yangilanadi — bu demo, shuning uchun holat bir necha soniyada o'zi o'zgaradi.",
    empty: "Hozircha buyurtma yo'q.",
    emptyHint: "Bozordan mahsulot tanlab, birinchi buyurtmani bering.",
    orderNo: "Buyurtma",
    statuses: ["Qabul qilindi", "Yig'ilmoqda", "Yo'lda", "Yetkazildi"],
    items: "mahsulot",
    total: "Jami",
    window: "Yetkazish oynasi",
    note: "Demo buyurtma · to'lov olinmagan",
    live: "jonli",
    sum: "so'm",
  },
  toast: { added: "Savatga qo'shildi", placed: "Buyurtma qabul qilindi" },
  showcase: {
    eyebrow: "3D ko'rgazma",
    hint: "Sabzavot ustiga bosing — oldinga chiqadi va ma'lumoti ochiladi",
    close: "Yopish",
    back: "Orqaga",
    prev: "Oldingi mahsulot",
    next: "Keyingi mahsulot",
    infoTitle: "Mahsulot haqida",
    farm: "Fermer",
    distance: "Masofa",
    rating: "Reyting",
    price: "Narx",
    stock: "Bugungi qoldiq",
    cta: "3D ko'rgazma",
    order: "Buyurtma berish",
  },
  produce: {
    tomato: { name: "Pomidor", unit: "«Bektemir» navi" },
    cucumber: { name: "Bodring", unit: "issiqxona" },
    greens: { name: "Ko'kat", unit: "to'plam · 500 g" },
    pepper: { name: "Qalampir", unit: "«Lola» navi" },
    eggplant: { name: "Baqlajon", unit: "«Yangi» navi" },
    strawberry: { name: "Qulupnay", unit: "1 kg · quti" },
  },
  a11y: {
    lang: "Til",
    tabs: "Demo bo'limlari",
    themeToLight: "Kunduzgi rejimga o'tish",
    themeToDark: "Kechki rejimga o'tish",
    cart: "Savatni ochish",
    demo: "Demo ilova",
  },
};

const ru: Dict = {
  siteUrl: "https://harvest-theta-fawn.vercel.app",
  meta: {
    title: "Harvest — Рынок (демо)",
    description:
      "Демо Harvest: фермеры показывают урожай на сегодня. Соберите корзину, выберите окно доставки и оформите заказ.",
  },
  demoBadge: "демо",
  back: "Главная страница",
  tabs: { market: "Рынок", farms: "Фермеры", cart: "Корзина", orders: "Заказы" },
  market: {
    title: "Рынок на сегодня",
    lead: "Фермеры выставляют здесь урожай на сегодня. Соберите корзину и выберите окно доставки — сбор урожая начнётся в 06:00.",
    live: "живое демо",
    searchLabel: "Поиск",
    searchPh: "Например, помидор",
    categories: { all: "Все", veg: "Овощи", greens: "Зелень", fruit: "Фрукты" },
    farmFilter: "Ферма",
    allFarms: "Все фермеры",
    add: "В корзину",
    inCart: "В корзине",
    stock: "остаток",
    noResults: "По этому запросу ничего не найдено.",
    perKg: "сум/кг",
    kg: "кг",
    sum: "сум",
  },
  farms: {
    title: "Фермеры",
    lead: "Каждый фермер сам назначает цену на свой урожай. Посмотрите остаток и расстояние и добавьте продукты в корзину.",
    rating: "рейтинг",
    stock: "Остаток на сегодня",
    add: "В корзину",
    produceTitle: "Урожай на сегодня",
  },
  cart: {
    title: "Корзина",
    empty: "Корзина пока пуста.",
    emptyHint: "Выберите продукты на рынке — цена и остаток в одном месте.",
    clear: "Очистить",
    items: "поз.",
    subtotal: "Продукты",
    commission: "Сервис · 4%",
    total: "Итого",
    window: "Окно доставки",
    windows: ["06:00 – 08:00", "08:00 – 10:00", "10:00 – 12:00"],
    checkout: "Оформить заказ",
    remove: "Удалить",
    qty: "Количество",
    formTitle: "Данные заказа",
    farm: "Ближайшая ферма",
    produce: "Овощи или фрукты",
    name: "Имя и фамилия",
    namePh: "Например, Дониёр Абдураззоков",
    card: "Номер карты",
    cardPh: "8600 0000 0000 0000",
    phone: "Номер телефона",
    phonePh: "+998 90 123 45 67",
    address: "Адрес",
    addressPh: "Улица, дом, подъезд",
    country: "Страна",
    mapTitle: "Отметьте адрес на карте",
    mapHint:
      "Нажмите на карту — адрес заполнится сам. Квартиру или подъезд можно дописать.",
    locate: "Моё местоположение",
    mapOpen: "Открыть в Яндекс Картах",
    lookup: "Ищем адрес…",
    geoError: "Не удалось определить адрес — впишите его вручную.",
    validation: "Пожалуйста, заполните все поля корректно.",
    confirm: "Заказать",
    backToCart: "Назад в корзину",
    toMarket: "Вернуться на рынок",
    note: "Демо: корзина хранится в браузере · оплаты нет",
    sum: "сум",
    kg: "кг",
  },
  success: {
    title: "Заказ принят",
    desc: "Это демо-заказ: реальная оплата не проводилась, данные не отправлены на сервер. Фермер соберёт урожай утром и доставит его вам.",
    orderNo: "Номер заказа",
    window: "Окно доставки",
    total: "Сумма",
    market: "Вернуться на рынок",
    orders: "Мои заказы",
  },
  orders: {
    title: "Заказы",
    lead: "Статус каждого заказа обновляется вживую — это демо, поэтому статус меняется сам за несколько секунд.",
    empty: "Заказов пока нет.",
    emptyHint: "Выберите продукты на рынке и оформите первый заказ.",
    orderNo: "Заказ",
    statuses: ["Принят", "Собирается", "В пути", "Доставлен"],
    items: "поз.",
    total: "Итого",
    window: "Окно доставки",
    note: "Демо-заказ · оплата не взималась",
    live: "вживую",
    sum: "сум",
  },
  toast: { added: "Добавлено в корзину", placed: "Заказ принят" },
  showcase: {
    eyebrow: "3D-витрина",
    hint: "Нажмите на продукт — он выйдет вперёд и откроется информация",
    close: "Закрыть",
    back: "Назад",
    prev: "Предыдущий продукт",
    next: "Следующий продукт",
    infoTitle: "О продукте",
    farm: "Фермер",
    distance: "Расстояние",
    rating: "Рейтинг",
    price: "Цена",
    stock: "Остаток на сегодня",
    cta: "3D-витрина",
    order: "Заказать",
  },
  produce: {
    tomato: { name: "Помидор", unit: "сорт «Бектемир»" },
    cucumber: { name: "Огурец", unit: "тепличный" },
    greens: { name: "Зелень", unit: "набор · 500 г" },
    pepper: { name: "Перец", unit: "сорт «Лола»" },
    eggplant: { name: "Баклажан", unit: "сорт «Янги»" },
    strawberry: { name: "Клубника", unit: "1 кг · коробка" },
  },
  a11y: {
    lang: "Язык",
    tabs: "Разделы демо",
    themeToLight: "Включить светлую тему",
    themeToDark: "Включить тёмную тему",
    cart: "Открыть корзину",
    demo: "Демо-приложение",
  },
};

const en: Dict = {
  siteUrl: "https://harvest-theta-fawn.vercel.app",
  meta: {
    title: "Harvest — Market (demo)",
    description:
      "Harvest demo: farms list today's harvest in one place. Build a cart, pick a delivery window and place an order.",
  },
  demoBadge: "demo",
  back: "Landing page",
  tabs: { market: "Market", farms: "Farms", cart: "Cart", orders: "Orders" },
  market: {
    title: "Today's market",
    lead: "Farms list today's harvest here. Add to cart, pick a delivery window — picking starts at 06:00.",
    live: "live demo",
    searchLabel: "Search",
    searchPh: "e.g. tomato",
    categories: { all: "All", veg: "Vegetables", greens: "Greens", fruit: "Fruit" },
    farmFilter: "Farm",
    allFarms: "All farms",
    add: "Add to cart",
    inCart: "In cart",
    stock: "in stock",
    noResults: "Nothing matches this search.",
    perKg: "UZS/kg",
    kg: "kg",
    sum: "UZS",
  },
  farms: {
    title: "Farms",
    lead: "Every farm sets its own price. Check today's stock and the distance, then add produce straight to your cart.",
    rating: "rating",
    stock: "Today's stock",
    add: "Add to cart",
    produceTitle: "Today's harvest",
  },
  cart: {
    title: "Cart",
    empty: "Your cart is empty.",
    emptyHint: "Pick produce from the market — price and stock in one place.",
    clear: "Clear",
    items: "items",
    subtotal: "Produce",
    commission: "Service fee · 4%",
    total: "Total",
    window: "Delivery window",
    windows: ["06:00 – 08:00", "08:00 – 10:00", "10:00 – 12:00"],
    checkout: "Review order",
    remove: "Remove",
    qty: "Quantity",
    formTitle: "Order details",
    farm: "Nearest farm",
    produce: "Vegetable or fruit",
    name: "First and last name",
    namePh: "e.g. Doniyor Abdurazzoqov",
    card: "Card number",
    cardPh: "8600 0000 0000 0000",
    phone: "Phone number",
    phonePh: "+998 90 123 45 67",
    address: "Address",
    addressPh: "Street, building, entrance",
    country: "Country",
    mapTitle: "Pin your address on the map",
    mapHint:
      "Tap the map — the address fills itself. Add the flat or entrance yourself.",
    locate: "My location",
    mapOpen: "Open in Yandex Maps",
    lookup: "Looking up the address…",
    geoError: "Could not look up the address — type it manually.",
    validation: "Please fill in every field correctly.",
    confirm: "Place order",
    backToCart: "Back to cart",
    toMarket: "Back to the market",
    note: "Demo: the cart is stored in your browser · no payment",
    sum: "UZS",
    kg: "kg",
  },
  success: {
    title: "Order received",
    desc: "This is a demo order: no real payment was taken and nothing was sent to a server. The farm will pick the harvest in the morning and deliver it to you.",
    orderNo: "Order number",
    window: "Delivery window",
    total: "Total",
    market: "Back to the market",
    orders: "My orders",
  },
  orders: {
    title: "Orders",
    lead: "Each order's status updates live — this is a demo, so it moves on its own within a few seconds.",
    empty: "No orders yet.",
    emptyHint: "Pick produce on the market and place your first order.",
    orderNo: "Order",
    statuses: ["Received", "Picking", "On the way", "Delivered"],
    items: "items",
    total: "Total",
    window: "Delivery window",
    note: "Demo order · no payment taken",
    live: "live",
    sum: "UZS",
  },
  toast: { added: "Added to cart", placed: "Order received" },
  showcase: {
    eyebrow: "3D showcase",
    hint: "Tap a produce — it steps forward and opens its details",
    close: "Close",
    back: "Back",
    prev: "Previous produce",
    next: "Next produce",
    infoTitle: "About this produce",
    farm: "Farm",
    distance: "Distance",
    rating: "Rating",
    price: "Price",
    stock: "Today's stock",
    cta: "3D showcase",
    order: "Order",
  },
  produce: {
    tomato: { name: "Tomato", unit: "Bektemir variety" },
    cucumber: { name: "Cucumber", unit: "greenhouse" },
    greens: { name: "Greens", unit: "bunch · 500 g" },
    pepper: { name: "Pepper", unit: "Lola variety" },
    eggplant: { name: "Eggplant", unit: "Yangi variety" },
    strawberry: { name: "Strawberry", unit: "1 kg · box" },
  },
  a11y: {
    lang: "Language",
    tabs: "Demo sections",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    cart: "Open cart",
    demo: "Demo app",
  },
};

export const DICT: Record<Lang, Dict> = { uz, ru, en };
