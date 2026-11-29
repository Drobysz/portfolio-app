# SEO-аудит Drobysz Web + анализ конкурентов

- Первая версия: 28.11.2026.
- Обновлено: 29.11.2026, состояние `main` на коммите `bcf933b`.

Страница `/resume` и кнопки скачивания CV в header и footer сознательно не анализировались.

**Как проверялось:**
- чтение кода;
- локальный `next dev` и разбор отданного HTML (то, что Googlebot видит без JS);
- поиск бренда в выдаче;
- разбор ~15 конкурентов по запросам FR/EN: title, meta, H1, JSON-LD, структура URL.

**Ограничения:**
- поиск шёл по американскому индексу, поэтому это сигнал, а не точные позиции в Google.fr/.ch;
- нет данных о частотности запросов и о Local Pack;
- Lighthouse на проде не запускался.

---

## 1. Главный вывод (обновлено)

**Было (28.11):** для поисковика сайт выглядел как портфолио студента-разработчика:
- главная = «Parcours»;
- без H1;
- без коммерческих запросов, городов и упоминания 3D.

**Стало (29.11):** сайт позиционирован как **агентство сайтов с 3D и анимацией, базирующееся в Besançon (Doubs, BFC)**:
- главная = услуги;
- title, meta, H1, Open Graph и JSON-LD сформулированы под коммерческие запросы;
- техническая база для индексации готова: sitemap, robots, canonical, hreflang, 404.

**Что ещё тормозит рост:**
- мало текста;
- кейсы рендерятся только на клиенте;
- нет страниц под отдельные услуги, FAQ и контактов;
- нет отзывов и внешних ссылок.

Ниша **«site web 3D / immersif / animé» + город** по-прежнему почти пустая (см. раздел 4).

---

## 2. Что уже исправлено

| # | Было | Что сделано | Коммит |
|---|---|---|---|
| 1 | Главная = биография, title `Parcours` | Услуги стали главной `/`, биография переехала на `/history` | `f3d8965` |
| 2 | H1 «Je propose une large gamme» | Новый H1 «Transformez votre site» и подзаголовок про 3D, parallax и интерактивность; переведено на en и de | `0bdaf4d`, `e8a8365` |
| 3 | Нет H1 на странице биографии | Hero-заголовок `/history` в `<h1>`: «Parcours d'Alexander Drobysz» | `324ea92` |
| 4 | Метаданные «beginning developer», title без бренда и города | Title, description, OG и Twitter на всех страницах через `helpers/seo.ts → pageMetadata()`. FR-главная: «Agence web 3D à Besançon · Sites animés \| Drobysz Web» | `eb8a474` |
| 5 | Нет `metadataBase`, canonical, OG, JSON-LD | Сделано:<br>• `metadataBase` из `NEXT_PUBLIC_APP_URL`;<br>• canonical на каждой странице;<br>• hreflang (en/fr/de + x-default) в sitemap и в заголовке `Link`;<br>• генерируемая OG-картинка `app/[locale]/opengraph-image.tsx` (1200×630);<br>• на главной JSON-LD `ProfessionalService` (адрес Besançon/Doubs/BFC, телефон, email, `areaServed`, `knowsAbout`, `founder`, `OfferCatalog` из `services.json`) + `WebSite` | `eb8a474`, `673edf4` |
| 6 | `robots.txt` и `sitemap.xml` отдавали 404 | `app/robots.ts` (закрыт `/api/`) и `app/sitemap.ts`: 4 статичные страницы + проекты из API × 3 локали (≈51 URL), с `lastModified`, картинками и alternates | `5da6fd6` |
| 7 | Soft 404 на `/projects/zzzz` | `app/global-not-found.tsx` (noindex). Серверный `notFound()` для неизвестного slug (`queries/getProjectsServer.ts`, revalidate 600 с) и `generateMetadata` проекта из данных API | `363a71e`, `9b1b6fe` |
| 8 | `defaultLocale: 'en'`, лишние ru/it | `fr` по умолчанию, ru и it удалены (остались fr/en/de) | `4d24aff`, `7391733` |
| 9 | Битые LinkedIn и Discord, CTA через `router.push` | Ссылки исправлены, CTA стал настоящей ссылкой `<a href>` | `1faa563` |
| 10 | Пустые и общие alt | Переписаны все alt, кроме `/resume`. Неймспейс `Alt` в `messages/*.json`, у декоративных картинок `alt=""`, у div-картинок `role="img"` + `aria-label` | `8833382` |
| 11 | Видео 14 МБ, `logo.png` 1,5 МБ, TTF-шрифты, antd | `britney.mp4` ≈ 5 МБ, `logo.png` 360 КБ, шрифты в woff2, antd удалён | `7fa7428`, `b7c0045`, `9735d2d` |
| 12 | Цена «Site vitrine» выводилась дважды (`"0%"`) | `PriceTag` проверяет `comission !== "0%"` | — |
| 13 | Текст маскота про «дворянскую династию» | Заменён на аргументы о гибкости: бесплатная пробная страница, Klarna, модель с комиссией | `0bdaf4d` |
| 14 | Сборка на Vercel падала (ERESOLVE) | `@react-three/fiber` поднят до 9.8.2 (поддерживает React 19.3) | `dc97bdc` |
| 15 | При загрузке компоненты «сжимались» к центру (CLS) | `initial={false}` у `motion.header` | `c80a919` |
| 16 | Не было верификации Search Console | Мета-тег `google-site-verification` в layout | `bcf933b` |

---

## 3. Что осталось

### 🔴 Критичные

| # | Проблема | Где | Что делать |
|---|---|---|---|
| 1 | **`NEXT_PUBLIC_APP_URL` должен быть задан в Vercel до сборки.** `robots.txt` и `sitemap.xml` собираются статически. Без переменной в них и в canonical попадёт `http://localhost:3000` | Vercel → Environment Variables (Production + Preview) | Задать боевой домен без слеша в конце и пересобрать. Проверить `/robots.txt`, `/sitemap.xml`, `<link rel="canonical">` |
| 2 | **Кейсы рендерятся только на клиенте.** В HTML `/fr/projects` и `/fr/projects/{slug}` нет H1 и текста. Метаданные уже серверные, контент — нет | `projects/context/projects.context.tsx`, `ProjectPage.tsx`, `ProjectsFeed` | Отдавать список и страницу проекта из серверного компонента: `getProjectsServer()` уже есть, его можно передать как `fallbackData` в SWR. Добавить `generateStaticParams` |
| 3 | **SEO-поля проектов.** Description и alt берутся из `short_description` (EN) для всех языков | `projects/[project]/page.tsx` (TODO в коде) | Форма в админке: `seo_title`, `seo_description`, `image_alt` на каждый язык. Делаете сами, место подключения отмечено |
| 4 | **Мало текста.** На главной ~400 слов, у локальных лидеров 1 200–3 200 + FAQ | главная | Добавить блоки «Pourquoi la 3D», «Processus en 4 étapes», «Zone d'intervention» (Besançon, Haut-Doubs, BFC, Île-de-France, Lyon, Strasbourg, Lausanne, Genève одним абзацем), FAQ. FAQ сделаете позже, тогда же добавить JSON-LD `FAQPage` |
| 5 | **Нет страницы контактов и формы.** CTA ведёт на Linktree | `Contact.tsx:70` | Нужны `/contact` (форма, `tel:`, `mailto:`, зона обслуживания) и событие конверсии в GA4 или Plausible |

### 🟠 Важные

| # | Проблема | Где |
|---|---|---|
| 6 | **CLS из-за `useWindowWidth`.** До гидрации хук возвращает 0, поэтому 7 компонентов сначала рисуют мобильную версию. Лучше перейти на CSS media queries или `matchMedia` с SSR-безопасным значением по умолчанию | `Contact`, `MaskotImage`, `Services`, `SmoothScroll`, `Header`, `MenuBtn`, `SMBlock` |
| 7 | **Французский без диакритики** в оставшихся ключах: «Telecharger le CV», «Entree a l'IUT de Marne-la-Vallee», «Competences» и др. | `messages/fr.json` (`Home.*`, `Header`) |
| 8 | **Нет страниц под отдельные услуги.** Сейчас всё на одной странице: vitrine, e-commerce, réservation, marketplace, plateforme, refonte, site 3D | — |
| 9 | **Немецкая версия.** Рынка DE/CH-DE нет, страницы-дубли размывают краулинг. Варианты: убрать `de` или закрыть `noindex` и убрать из sitemap/hreflang | `i18n/routing.ts` |
| 10 | **`og:image:alt` на французском** для всех языков | `app/[locale]/opengraph-image.tsx` (`alt` — статичная константа) |
| 11 | **Проект «replica-bot» (реплики люкса)** в портфолио может навредить доверию и вызвать вопросы у Google по теме контрафакта. Лучше снять с публикации | админка |
| 12 | **Видео 5 МБ** на главной. Цель — 1–2 МБ, `poster`, `preload="none"`, загрузка при попадании во viewport | `public/britney.mp4` |

### 🟡 Мелкие

- В `data_json/SMList.json` «Linkedin» → «LinkedIn».
- `app/[locale]/projects/[project]/metadata.ts` больше не используется, его можно удалить.
- Текст маскота обещает «page d'essai gratuite», Klarna и комиссию. В Google Business и рекламе такие обещания писать нельзя (там запрещены промо и цены), на сайте можно.
- Цена «à partir de 600 €» — бизнес-решение. Учтите, что в выдаче она читается как бюджетный сегмент. У конкурентов: Okato 990 € HT, Hemote 500 €, Pixelium CHF 1 190.

---

## 4. Что делают конкуренты (выжимка, без изменений)

**Кто в выдаче:**

- **Besançon / Doubs:**
  - каталоги: PagesJaunes, LaFabriqueDuNet, Codeur, Malt;
  - агентства: okato.fr, digitalunicorn.fr, inumedia.fr;
  - национальные сайты с шаблонными страницами по городам: NovaTech (~300 URL), WebFrance (~5 700 URL), Hemote;
  - **по Morteau, Valdahon и Mamirolle реально местных страниц нет.**
- **Lausanne / Genève:** Infomaniak partners, local.ch, search.ch, pixelium.ch, geekworkers.ch, webdigital.ch, swisstomato.ch.
- **Lyon / Strasbourg / Paris PME:** почти полностью LaFabriqueDuNet; на английском — Clutch, DesignRush, Sortlist.
- **Ниша 3D:**
  - тонкие страницы: wstart.fr, ampleurweb.com/site-web-3d;
  - фриланс-площадки: Fiverr, Comeup, Malt;
  - Awwwards-студии почти не занимаются on-page SEO.

**Что общего у тех, кто побеждает:**

1. Title вида `Création site internet à {Ville} | Agence web {Brand}`.
2. H1 совпадает с точным запросом.
3. Открытые цены.
4. Процесс из 4–5 шагов + FAQ.
5. Богатый JSON-LD: `LocalBusiness`, `Service`, `Offer`, `FAQPage`, `AggregateRating`.
6. Отдельные страницы услуг и кейсов.
7. Отзывы в Google Business.

**Свободные места:**
- 3D + город;
- Doubs + Vaud/Genève одновременно (приграничье);
- открытые цены на 3D;
- контент вида «combien coûte un site 3D» или «site 3D et SEO».

Источники: okato.fr, digitalunicorn.fr/agence-web-besancon/, inumedia.fr/creation-site-internet-besancon/, novatechweb.fr/creation-site-besancon, webfrance.fr/creation-site-internet/morteau, hemote.app/agence-web/besancon, pixelium.ch, geekworkers.ch, webdigital.ch, swisstomato.ch, ampleurweb.com/site-web-3d, wstart.fr, lafabriquedunet.fr/agences/pages/agences-3d.

---

## 5. Рекомендации (с учётом ваших ограничений)

**Принятые решения:**
- **Страниц под каждый город не будет.** Регионы покрываются так:
  - `areaServed` в JSON-LD (уже сделано);
  - абзац «Zone d'intervention» на главной;
  - зоны обслуживания в Google Business Profile.
  
  Это честнее, чем doorway-страницы, и не наказывается Google.
- **FAQ, дополнительные страницы и SEO-форма в админке** — позже, их делаете вы.

### 5.1 Что даст больше всего (по порядку)

1. Задать `NEXT_PUBLIC_APP_URL` в Vercel. Затем отправить `sitemap.xml` в Search Console (верификация уже стоит) и в Bing Webmaster.
2. **Google Business Profile:**
   - основная категория «Concepteur de sites Web»;
   - зона обслуживания: Doubs, BFC и т. д.;
   - описание (черновик ниже);
   - фото работ;
   - отзывы от DP Carrelage, Au calme de la campagne, Pointet, DFClub, Renting.
3. Серверный рендер кейсов (пункт 2 раздела 3).
4. Блоки текста на главной: процесс, зона обслуживания, «pourquoi la 3D», FAQ.
5. `/contact` с формой и событием конверсии.
6. Страницы услуг. Первой — `/site-web-3d`: ниша почти пустая, демо можно встроить прямо на страницу.
7. Каталоги: LaFabriqueDuNet, Sortlist, Codeur, Malt, PagesJaunes, local.ch. Для EN — Clutch и DesignRush.
8. Площадки креативной индустрии: Awwwards, CSS Design Awards, Codrops. Они дают ссылки и доверие к 3D-экспертизе.
9. Попросить клиентов поставить ссылку «Site réalisé par Drobysz Web» в футере.

### 5.2 Описание для Google Business Profile (FR, ~700 из 750 символов)

> Drobysz Web est une agence web basée à Besançon, spécialisée dans la création de sites internet sur mesure avec animations 3D, parallax et interactions. Au lieu de simplement décrire votre produit ou service, votre site le montre : vos clients le visualisent et l'explorent.
>
> Nous réalisons des sites vitrines, boutiques e-commerce, sites de réservation en ligne, marketplaces et plateformes web, ainsi que la refonte de sites existants, pour les TPE et PME.
>
> Basés dans le Doubs, nous accompagnons les entreprises de Besançon, du Haut-Doubs et de Bourgogne-Franche-Comté, et travaillons à distance partout en France et en Suisse. Des sites rapides, adaptés au mobile et pensés pour le référencement.

**Правила для описания:**
- без ссылок, цен и акций;
- каждое ключевое слово один раз;
- главное в первых ~250 символах.

Адрес в профиле должен совпадать с сайтом (сейчас там только Besançon).

### 5.3 Ключевые слова по приоритету

- **P1 — ниша:** création site web 3D · site internet animé · site web immersif · site web interactif · agence web 3D · configurateur 3D web · 3D website development agency.
- **P1 — локальные:** agence web Besançon · création site internet Besançon · agence web Doubs · agence web Haut-Doubs · création site internet Morteau / Pontarlier / Valdahon.
- **P2 — Швейцария:** agence web Lausanne · agence web Genève · création site internet Suisse romande.
- **P2 — услуги:** création site vitrine sur mesure · création site e-commerce · site de réservation en ligne · création marketplace · plateforme web sur mesure · refonte site internet.
- **P3 — конкурентные:** agence web Paris / Lyon / Strasbourg — только длинный хвост и каталоги.

### 5.4 Контент-план (когда появится блог)

1. Combien coûte un site internet en 2026 ? (vitrine, e-commerce, 3D)
2. Combien coûte un site web 3D ?
3. Site 3D et SEO : immersif ET bien référencé ?
4. Site animé et Core Web Vitals
5. Refonte de site internet : 7 signes qu'il est temps
6. Site immersif pour horlogers et artisans du Haut-Doubs
7. Configurateur 3D en ligne : pour quels produits ?
8. Wix, WordPress ou sur mesure pour une PME ?
9. Site de réservation sans commission vs plateformes
10. Créer une marketplace : étapes, coût, délais

---

## 6. Дорожная карта (обновлено)

| Срок | Что | Статус |
|---|---|---|
| **Неделя 1** | Метаданные, H1, `fr` по умолчанию, sitemap/robots/canonical/OG/JSON-LD, 404, ссылки, alt, медиа и шрифты | ✅ сделано |
| **Сейчас** | `NEXT_PUBLIC_APP_URL` в Vercel, Search Console + sitemap, Google Business Profile, отзывы | ⏳ |
| **Недели 2–4** | SSR кейсов, SEO-форма в админке, текстовые блоки и FAQ на главной, `/contact`, `/site-web-3d`, диакритика в `fr.json`, CLS от `useWindowWidth` | ⏳ |
| **Месяцы 2–3** | Страницы услуг, каталоги, Awwwards/CSSDA, 2 статьи в месяц | ⏳ |
| **Далее** | EN-версия ключевых страниц, калькулятор стоимости, видео-демо 3D-кейсов, мониторинг в Search Console | ⏳ |
