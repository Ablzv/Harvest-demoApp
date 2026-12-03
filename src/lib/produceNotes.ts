import type { ProductId } from "./data";
import type { Lang } from "./i18n";

export const PRODUCE_NOTES: Record<Lang, Record<ProductId, string>> = {
  uz: {
    tomato: "Ertalab uzilgan, quyoshda pishgan. Sershira va shirin.",
    cucumber: "Kechasi uzilgan issiqxona bodringi. Qarsillaydi.",
    greens: "Rayhon, ko'k piyoz va kinza. Har kuni yangi teriladi.",
    pepper: "Qalin etli, salatga ham, qovurishga ham.",
    eggplant: "Mayda urug'li, achchiq emas. Grilda juda yaxshi.",
    strawberry: "Mavsumning birinchi qulupnayi, qo'lda terilgan.",
  },
  ru: {
    tomato: "Собран утром, дозрел на солнце. Сочный и сладкий.",
    cucumber: "Парниковый огурец ночного сбора. Хрустящий.",
    greens: "Базилик, зелёный лук и кинза. Свежий каждый день.",
    pepper: "Толстостенный: и в салат, и на гриль.",
    eggplant: "Мелкие семена, не горчит. Отлично на гриле.",
    strawberry: "Первая клубника сезона, собрана вручную.",
  },
  en: {
    tomato: "Picked at dawn, sun-ripened. Juicy and sweet.",
    cucumber: "Greenhouse cucumber picked at night. Crunchy.",
    greens: "Basil, spring onion and coriander. Fresh daily.",
    pepper: "Thick-walled: great in salads and on the grill.",
    eggplant: "Small seeds, never bitter. Excellent on the grill.",
    strawberry: "The season's first strawberries, hand-picked.",
  },
};
