const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vivglobalauto.com";

export const siteConfig = {
  name: "VIV Global Auto",
  title: "VIV Global Auto — імпорт автомобілів із США, Європи та Кореї",
  description:
    "VIV Global Auto — міжнародна компанія з підбору та доставки автомобілів із США, Європи, Кореї та Канади. 8+ років досвіду та понад 1000 доставлених авто.",
  ogDescription:
    "Підбір та доставка автомобілів із міжнародних ринків для клієнтів по всій Україні.",
  url: BASE_URL,
  ogImage: `${BASE_URL}/og/og-image.jpg`,
} as const;
