# SEO-аудит Drobysz Web + анализ конкурентов (28.11.2026)

Страница `/resume` и кнопки скачивания CV в header/footer сознательно не анализировались.

**Как проверялось:** чтение кода; локальный `next dev` и разбор отданного HTML (то, что Googlebot видит без JS); поиск бренда в выдаче; разбор ~15 конкурентов (title/meta/H1/JSON-LD/структура URL) по запросам FR/EN.
**Ограничения:** поиск шёл по американскому индексу — это сигнал, а не точные позиции Google.fr/.ch; нет данных о частотности и о Local Pack; боевой домен в коде не указан, Lighthouse на проде не запускался.

---

## 1. Главный вывод

Сейчас сайт с точки зрения поисковика — **портфолио студента-разработчика**, а не студия, которая делает сайты для бизнеса:

- главная = «Parcours» (олимпиада 2020, IUT, самообучение), title `Parcours`, без H1;
- на сайте нет ни одного коммерческого запроса (`création site internet`, `agence web`, города);
- главное УТП — **3D / parallax / интерактив** — в тексте не упоминается вообще (есть только «interactions fluides»);
- кейсы клиентов (dp-carrelage, pointet, dfclub, renting) есть только картинками в анимации, без страниц;
- поиск по «Drobysz» / «Drobysz Web» не находит ни одной страницы сайта.

Хорошая новость: ниша **«site web 3D / immersif / animé» + город** почти пустая (см. раздел 3). Ни одной страницы «3D + Besançon / Lausanne / Genève / Lyon» конкуренты не сделали.

---

## 2. Найденные изъяны

### 🔴 Критичные

| # | Проблема | Где | Почему плохо |
|---|---|---|---|
| 1 | **Позиционирование и метаданные не коммерческие.** Title: `Parcours`, `Services de développement web`, `Projects`, `ewenli`. Meta проектов: *«projects of beginning developer»* | `messages/*.json` → `Metadata`, `app/[locale]/projects/page.tsx:5`, `projects/[project]/page.tsx:9` | Нет ключей, нет города, нет бренда; слово «beginning» отпугивает именно ваш сегмент (МСБ ищет надёжного исполнителя) |
| 2 | **На главной нет H1.** Typewriter бьёт заголовок на `<span>` по одной букве с `display:none` (в HTML виден текст «S i t e d ' A l e x a n d e r») | `components/animations/TypeWriterEffectText.tsx` | Google получает разорванный, скрытый текст вместо главного заголовка |
| 3 | **H1 услуг ни о чём:** «Je propose une large gamme» | `Services.hero.title` | Самый весомый заголовок страницы потрачен впустую |
| 4 | **Проекты рендерятся только на клиенте** (SWR → `/api/get` → внешний API). В HTML `/fr/projects` 0 заголовков, в `/fr/projects/ewenli` ~20 слов, нет description | `projects/context/projects.context.tsx`, `ProjectPage.tsx` | Кейсы — лучший контент для студии, а поисковик видит пустые страницы |
| 5 | **Soft 404:** `/fr/projects/zzzz` отдаёт **200** | `projects/[project]/page.tsx` (`force-dynamic`, нет `notFound()` на сервере) | Мусорные URL попадают в индекс; `metadata.ts` с OG для проектов написан, но нигде не используется |
| 6 | **Нет технической базы:** `robots.txt` → 404, `sitemap.xml` → 404, нет `metadataBase`, canonical, Open Graph/Twitter, JSON-LD | `app/` | Медленная индексация; при репосте в соцсетях/мессенджерах нет превью; нет rich results |
| 7 | **Нет локальных сигналов:** ни городов, ни адреса, ни телефона на коммерческих страницах (контакты есть только в CV: Champs-sur-Marne). Нет страниц под Besançon / Haut-Doubs / Lausanne / Genève / Lyon / Strasbourg / Paris | весь сайт | По запросам «agence web + ville» без этого не ранжироваться |
| 8 | **Нет конверсии.** CTA «Parlons-en» = `router.push("https://linktr.ee/…")` — это кнопка, а не ссылка; нет страницы контактов и формы | `services/page/_sections/Contact/Contact.tsx:74` | Трафик уходит на Linktree; поисковик не видит путь к контакту; Google Ads/GA4-конверсии не отследить |

### 🟠 Важные

| # | Проблема | Где |
|---|---|---|
| 9 | **Мало текста:** главная ~380 слов (почти всё — биография), услуги ~255. У локальных лидеров 1 200–3 200 слов + FAQ | — |
| 10 | **Языки:** `defaultLocale: 'en'`, `/` → 307 на `/en`. Для рынка FR/CH основной язык должен быть `fr`. de/it/ru — рынков нет (Lausanne/Genève франкоязычные), ru точно не нужен; страницы-дубли размывают краулинг. hreflang в HTTP-заголовке `Link` есть (next-intl), но без `fr-CH` | `i18n/routing.ts` |
| 11 | **Битые и сомнительные внешние ссылки:** LinkedIn без `https://` (`www.linkedin.com/...` → относительная ссылка → 404 на вашем домене), Discord `channels/@drobysz` — невалидный URL | `data_json/SMList.json` |
| 12 | **Alt-тексты пустые или общие:** `logo`, `social media` ×5, `Image du service`, 3 пустых `alt=""` на главной; на картинках клиентов — только «Site vitrine» и т.п. | `Logo.tsx`, `SMicon`, `Links.tsx`, `SwipingFolders` |
| 13 | **Вес страниц:** `britney.mp4` 14 МБ на /services, 9 предзагружаемых шрифтов (часть TTF, не woff2), `logo.png` 1,5 МБ; в зависимостях MUI + antd + framer-motion + three + locomotive-scroll + lottie. Для 3D-студии это ещё и репутационный риск: клиент проверит PageSpeed | `public/`, `fonts/fonts.ts`, `package.json` |
| 14 | **Качество французского текста:** нет диакритики («Telecharger», «Competences», «Entree a l'IUT»); путаются «je» и «notre» | `messages/fr.json` |

### 🟡 Мелкие и некритичные

- Текст про «польскую дворянскую династию» у маскота не работает ни на SEO, ни на доверие МСБ. Лучше заменить на «почему мы» (сроки, поддержка, скорость 3D).
- У карточки «Site vitrine» цена выводится дважды: `"0%"` — truthy-строка, поэтому рендерится второй `PriceTag` (`Card.tsx`).
- Цена «à partir de 600 €» на фоне «агентства со сложной 3D-анимацией» выглядит как сигнал низкой цены, а не премиального продукта. У локальных конкурентов: Okato 990 € HT, Hemote 500 €, Pixelium CHF 1 190. Это бизнес-решение, но в выдаче цена часто стоит прямо в title/meta.
- Заголовок «Projects» и мета захардкожены на английском для всех языков.

---

## 3. Что делают конкуренты (выжимка)

**Кто в выдаче:**

- **Besançon / Doubs** — каталоги (PagesJaunes, LaFabriqueDuNet, Codeur, Malt) и агентства: okato.fr, digitalunicorn.fr, inumedia.fr. Половина «местных» на деле — национальные сайты с шаблонными страницами по городам: NovaTech (~300 URL), WebFrance (~5 700 URL), Hemote. **По Morteau / Valdahon / Mamirolle реально местных страниц нет.**
- **Lausanne / Genève** — Infomaniak partners, local.ch, search.ch, pixelium.ch, geekworkers.ch, webdigital.ch, swisstomato.ch.
- **Lyon / Strasbourg / Paris PME** — почти полностью LaFabriqueDuNet; на английском — Clutch, DesignRush, Sortlist.
- **Ниша 3D** — несколько тонких страниц: wstart.fr (~590 слов, H1 на английском), ampleurweb.com/site-web-3d (без FAQ и цен). Остальное — Fiverr, Comeup, Malt. Awwwards-студии (Little Workshop, Bonhomme) почти не занимаются on-page SEO.

**Что общего у тех, кто побеждает:**

1. **Title:** `Création site internet à {Ville} | Agence web {Brand}` или `… {Ville} dès 999 €`. Ключ впереди, бренд в конце, 55–65 символов.
2. **Meta:** услуга + город + (25)/(Doubs) + типы сайтов + доказательство (✓ délai, ✓ SEO) + «Devis gratuit sous 24h».
3. **H1 = точный запрос:** «Agence web à Besançon».
4. **Городские страницы с уникальным локальным текстом:** экономика региона (horlogerie, microtechniques), «villes proches desservies», местные ориентиры (у Pixelium: «un café au Flon»). У сильного швейцарского сайта — отдельная страница-хаб на каждый кантон.
5. **Открытые цены, вплоть до калькулятора** (Pixelium).
6. **Процесс из 4–5 шагов + FAQ на 8–10 вопросов** под каждый город.
7. **Богатый JSON-LD:** `ProfessionalService`/`LocalBusiness` с `areaServed` и `geo`, `Service` + `Offer` с ценой, `FAQPage`, `AggregateRating`, `BreadcrumbList`.
8. **Отдельные страницы** под каждую услугу, цены и кейсы с отраслевыми slug'ами, плюс блог о ценах, Google Business Profile и локальном SEO.
9. Швейцарские агентства уже пишут **«SEO / GEO»** — оптимизация под AI-ответы.

**Свободные места на рынке:**

- **3D + город** — никто.
- **Doubs + Vaud/Genève одновременно (приграничье через Morteau)** — никто.
- **Открытые цены на 3D** — никто: у всех «sur devis».
- **Темы контента:** «combien coûte un site 3D», «site 3D et SEO / performance», «site immersif pour artisan / horloger / immobilier / hôtel» — никто.

Источники: okato.fr, digitalunicorn.fr/agence-web-besancon/, inumedia.fr/creation-site-internet-besancon/, novatechweb.fr/creation-site-besancon, webfrance.fr/creation-site-internet/morteau, hemote.app/agence-web/besancon, pixelium.ch, pixelium.ch/prix-creation-site-internet, geekworkers.ch, webdigital.ch, swisstomato.ch/en/webdesign-geneva-zurich/, ampleurweb.com/site-web-3d, wstart.fr/creation-site-web/3d-website-development/, littleworkshop.fr, digidop.com/fr, lafabriquedunet.fr/agences/pages/agences-3d.

---

## 4. Рекомендации

### 4.1 Позиционирование (одной фразой)

> **Studio web créatif : sites 3D, animés et interactifs pour PME — de la vitrine à la marketplace.** Basé entre Besançon et Paris, intervient en Franche-Comté, Île-de-France, Lyon, Strasbourg, Lausanne et Genève.

Ваше УТП «продукт не описывают, а дают покрутить в 3D» должно стоять в H1 главной, в title и в первом абзаце. И важная деталь, которой нет у конкурентов: **«un site 3D qui reste rapide et bien référencé»**. Подкрепите своими цифрами PageSpeed.

### 4.2 Новая структура сайта (FR — основной язык)

```
/fr                                   ← главная = коммерческая (студия, 3D, услуги, кейсы, отзывы, FAQ, CTA)
/fr/site-web-3d                       ← пиллар ниши: 3D, parallax, interactif, configurateur, демо прямо на странице
/fr/creation-site-vitrine
/fr/creation-site-e-commerce
/fr/site-reservation-en-ligne
/fr/creation-marketplace
/fr/plateforme-web-sur-mesure
/fr/refonte-site-internet             ← ваш сегмент «апгрейд сайта»
/fr/tarifs                            ← прозрачные пакеты (vitrine animée / vitrine 3D / e-commerce / …)
/fr/realisations                      ← SSR-список кейсов
/fr/realisations/{secteur-client}     ← dp-carrelage, pointet, dfclub, renting, ewenli…: задача → решение → результат
/fr/agence-web-besancon               ← + École-Valentin, Mamirolle в тексте
/fr/agence-web-haut-doubs             ← Morteau, Valdahon, Pontarlier (одна сильная страница, а не 3 тонких)
/fr/agence-web-paris                  ← Île-de-France
/fr/agence-web-lyon
/fr/agence-web-strasbourg
/fr-ch/agence-web-lausanne            ← цены в CHF, hreflang fr-CH
/fr-ch/agence-web-geneve
/fr/a-propos                          ← сюда переезжает «Parcours» (E-E-A-T: кто стоит за студией)
/fr/contact                           ← форма + телефон + email + зона обслуживания
/fr/blog/...
/en/...                               ← EN-версия ключевых страниц (Geneva, международные клиенты)
```

**Важно про городские страницы.** Google наказывает doorway-страницы, где меняется только название города. На каждой нужны:

- уникальный текст о местной экономике (часовое дело и микротехника в Doubs, финансы и NGO в Genève, туризм в Vaud…);
- местный кейс, если он есть;
- формат встреч (на месте / онлайн);
- свой FAQ.

Если честного контента на город нет — не делайте страницу, лучше упомяните город на региональной.

**Языки.** `defaultLocale: 'fr'`. Индексировать `fr`, `fr-CH` (или только CH-страницы) и `en`. `de`/`it`/`ru` либо убрать, либо закрыть `noindex` и не включать в sitemap/hreflang, пока под них нет рынка и переведённого контента.

### 4.3 Готовые title / meta / H1 (примеры)

| Страница | Title | Meta description | H1 |
|---|---|---|---|
| Главная FR | `Agence web créative : sites 3D & animés pour PME \| Drobysz Web` | `Création de sites internet sur mesure avec animations 3D, parallax et interactions : vitrine, e-commerce, réservation, marketplace. Besançon, Paris, Lausanne, Genève. Devis gratuit sous 24h.` | `Des sites web 3D et interactifs qui font vendre` |
| 3D | `Création de site web 3D et animé (Three.js) \| Drobysz Web` | `Sites immersifs en 3D : produits manipulables, configurateurs, animations au défilement — rapides et bien référencés. Démo sur la page, tarifs dès X €.` | `Site web 3D : votre produit se manipule, il ne se décrit plus` |
| Besançon | `Création site internet Besançon (25) \| Agence web Drobysz Web` | `Agence web à Besançon : sites vitrines, e-commerce et réservation sur mesure, animations 3D et parallax. Intervention à École-Valentin, Mamirolle et dans tout le Doubs. Devis gratuit.` | `Création de site internet à Besançon` |
| Haut-Doubs | `Agence web Haut-Doubs : Morteau, Pontarlier, Valdahon \| Drobysz Web` | `Création et refonte de sites internet pour les entreprises du Haut-Doubs, côté France et Suisse. Sites animés et 3D, prix en € ou CHF.` | `Agence web dans le Haut-Doubs` |
| Lausanne | `Agence web Lausanne : sites 3D & sur mesure \| Drobysz Web` | `Création de sites internet interactifs pour PME vaudoises : vitrine, e-commerce, réservation. Animations 3D, SEO inclus, prix en CHF.` | `Votre agence web créative à Lausanne` |
| Tarifs | `Prix création site internet 2026 : vitrine, e-commerce, 3D \| Drobysz Web` | `Tarifs transparents : site vitrine animé dès …, site 3D dès …, e-commerce dès …. Ce qui est inclus, délais, maintenance.` | `Combien coûte un site internet ?` |
| EN главная | `Creative web studio: 3D & interactive websites for SMBs \| Drobysz Web` | `Custom websites with 3D, parallax and interactive storytelling — showcase, e-commerce, booking, marketplace. Paris, Lyon, Geneva, Lausanne.` | `3D & interactive websites that sell` |

### 4.4 Технические доработки в коде

1. **`metadataBase` + `alternates`** (canonical и `languages` с `fr-FR` / `fr-CH` / `en` / `x-default`) в `generateMetadata` каждой страницы.
2. **`app/sitemap.ts` и `app/robots.ts`**: в sitemap только индексируемые локали; `/api/` закрыть.
3. **Open Graph:** `app/[locale]/opengraph-image.tsx` (или статичное изображение 1200×630) + `twitter: summary_large_image`.
4. **JSON-LD в layout и на страницах:**
   - `ProfessionalService` (name, url, logo, telephone, email, `areaServed`: список городов и регионов, `priceRange`, `sameAs`);
   - на страницах услуг — `Service` + `Offer` с ценой;
   - `FAQPage` на страницах с FAQ;
   - `BreadcrumbList`;
   - `AggregateRating` — только когда появятся реальные отзывы.
5. **Кейсы на сервере:**
   - получать проекты в серверном компоненте (`fetch` с `revalidate`) или из локального JSON;
   - `generateStaticParams` для slug'ов;
   - `notFound()` для неизвестного slug (уберёт soft 404);
   - `generateMetadata` из данных проекта (подключить уже написанный `metadata.ts`).
6. **H1 на главной:** настоящий `<h1>` с полным текстом в HTML, анимация — поверх (`aria-hidden` на буквенных span'ах + `sr-only` текст), без `display:none` на контенте.
7. **CTA:** `<Link href="/contact">` вместо `router.push` на Linktree; форма + `tel:` / `mailto:`; события в GA4 / Plausible.
8. **Ссылки:** `https://` для LinkedIn, исправить Discord; осмысленные `alt` на скриншотах клиентов («Site vitrine animé pour DP Carrelage, carreleur à …»).
9. **Скорость:**
   - видео: сжать до ~1–2 МБ, `poster`, `preload="none"`, грузить при попадании во viewport;
   - шрифты: перевести в woff2, оставить 2–3 начертания и `display: swap`;
   - 3D/canvas: динамический импорт (`next/dynamic`, `ssr:false`), пауза вне экрана, `prefers-reduced-motion`;
   - зависимости: убрать MUI или antd (используются только ради спиннера/скелетона).

   Цель — LCP < 2,5 с на мобильном. Это одновременно и SEO, и продающий аргумент.
10. **Тексты:** вычитать `fr.json` с диакритикой, выбрать одно лицо («je» как freelance-studio или «nous» как studio) и держаться его.

### 4.5 Внешнее (off-page) и локальное SEO

- **Google Business Profile** — категория «Concepteur de sites Web». Если работаете без офиса — режим «service-area business» со скрытым адресом и зонами обслуживания (Doubs, Île-de-France…). Один реальный адрес = один профиль. Для Швейцарии отдельный профиль возможен только при реальном адресе там.
- **Отзывы** от текущих клиентов (dp-carrelage, pointet, dfclub, renting) в GBP + цитаты в кейсах. Попросить ссылку «Site réalisé par Drobysz Web» в футере клиентских сайтов.
- **Каталоги**, которые сами занимают выдачу: LaFabriqueDuNet, Sortlist, Codeur, Malt, PagesJaunes; local.ch и search.ch; партнёрский каталог Infomaniak (часто в швейцарской выдаче); Clutch и DesignRush для EN.
- **Площадки креативной индустрии:** Awwwards, CSS Design Awards, FWA, Codrops (разбор вашей анимации). Дают и ссылки, и доверие именно к 3D-экспертизе: в нише 3D конкуренты держатся на наградах.
- **Одинаковые NAP** (название, адрес, телефон) везде.

### 4.6 Контент-план (первые 10 статей)

1. Combien coûte un site internet en 2026 ? (vitrine, e-commerce, 3D)
2. Combien coûte un site web 3D ? Exemples et fourchettes de prix
3. Site 3D et SEO : peut-on avoir un site immersif ET bien référencé ?
4. Site animé et Core Web Vitals : comment garder un site rapide
5. Refonte de site internet : 7 signes qu'il est temps (pour PME)
6. Site immersif pour horlogers et artisans du Haut-Doubs : exemples
7. Configurateur 3D en ligne : pour quels produits, quel ROI ?
8. Wix, WordPress ou sur mesure : que choisir pour une PME ?
9. Site de réservation en ligne : sans commission vs plateformes (Booking, Airbnb, Planity…)
10. Créer une marketplace : étapes, coût, délais

Каждая статья ссылается на страницу услуги и городскую страницу. Каждая страница услуги ссылается на 2–3 кейса.

### 4.7 Ключевые слова по приоритету

- **P1 — ниша, где можно выиграть быстро:** création site web 3D · site internet animé 3D · site web immersif · site web interactif · agence site immersif · configurateur 3D web · développeur Three.js freelance · 3D website development agency · immersive website design Geneva.
- **P1 — локальные с низкой конкуренцией:** création site internet Morteau / Pontarlier / Valdahon · agence web Haut-Doubs · création site internet Besançon · agence web Besançon · développeur web freelance Besançon.
- **P2 — Швейцария:** agence web Lausanne · création site internet Lausanne · agence web Genève · création site internet Genève · prix site internet Suisse.
- **P2 — услуги:** création site vitrine sur mesure · création site e-commerce sur mesure · site de réservation en ligne · création marketplace · plateforme web sur mesure · refonte site internet.
- **P3 — конкурентные (только длинный хвост и каталоги):** agence web Paris PME · agence web Lyon site sur mesure · agence web Strasbourg · web design agency Paris.

---

## 5. Дорожная карта

| Срок | Что | Эффект |
|---|---|---|
| **Неделя 1** | Метаданные, H1, `fr` по умолчанию, sitemap/robots/canonical/OG/JSON-LD, кейсы на сервере + 404, битые ссылки, CTA → /contact, сжатие видео и шрифтов | Сайт становится индексируемым и понятным Google |
| **Недели 2–4** | Новая главная, /site-web-3d, страницы услуг, /tarifs, 4–5 кейсов, /contact, /a-propos; Besançon и Haut-Doubs; Google Business Profile; Search Console + Bing Webmaster | Первые позиции по нише 3D и малым городам Doubs |
| **Месяцы 2–3** | Lausanne / Genève (fr-CH, CHF), Paris / Lyon / Strasbourg; 2 статьи в месяц; каталоги; отзывы; конкурсы Awwwards/CSSDA | Рост локальной видимости, ссылочная масса, доверие |
| **Далее** | EN-версия ключевых страниц, калькулятор стоимости, видео-демо 3D-кейсов, мониторинг в Search Console | Масштабирование |
