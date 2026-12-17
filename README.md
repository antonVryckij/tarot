# Таро Манара — лендінг курсу

Лендінг навчального курсу Лариси Вруцької. Розгорнуто на Cloudflare Pages: **https://vrutska.com**

Дизайн-джерело: артефакт «Таро Манара — лендінг курсу» (дошки «Десктоп» 1440px і «Мобільна версія» 390px).

## Стек

- [Astro](https://astro.build) — статична генерація, 0 KB JS за замовчуванням; JS є лише в трьох острівцях (меню, квіз тарифу, аудіо).
- Чистий CSS із custom properties (без Tailwind/препроцесорів), scoped-стилі в компонентах.
- Шрифти self-hosted через Fontsource (Cormorant Garamond + Manrope, з кирилицею) — без запитів до Google Fonts.
- `astro:assets` — фото автоматично конвертуються в AVIF/WebP з `srcset` під різні екрани.
- SEO: `<title>`/description, canonical, Open Graph, JSON-LD `Course` з цінами, `sitemap-index.xml`, `robots.txt`.

## Команди

```bash
npm install
npm run dev       # http://localhost:4321/
npm run build     # → dist/
npm run preview
```

## Деплой

Cloudflare Pages (проєкт `tarot-manara`) підключений до репозиторію через Git-інтеграцію:

- push у `main` → production на https://vrutska.com;
- будь-яка інша гілка чи PR → preview-деплой, посилання Cloudflare додає коментарем у PR.

Налаштування збірки: `npm run build`, вихідна папка `dist`. Змінні середовища: `NODE_VERSION=22`, `SITE_URL`, `BASE_PATH=/`
(дефолти в `astro.config.mjs` збігаються з ними).

Домен `vrutska.com` зареєстровано в Cloudflare Registrar, DNS у тому ж акаунті (CNAME `@` і `www` → `tarot-manara.pages.dev`).
`www.vrutska.com` і `tarot-manara.pages.dev` редиректять 301 на `https://vrutska.com` через Bulk Redirects
(список `vrutska_redirects`). Preview-адреси `*.tarot-manara.pages.dev` редирект не зачіпає.

## Структура

```
src/
  styles/tokens.css      ← дизайн-токени (єдине джерело значень)
  styles/base.css        ← reset, типографіка, .container / .section
  data/content.ts        ← увесь текст сторінки
  components/ui/         ← Button, Icon, SectionHeading, StatList
  components/decor/     ← Glow, CardFan (фоновий декор)
  components/sections/   ← Hero, Course, About, Reviews, Prices, ForWhom, Contacts
  components/SiteHeader.astro
  layouts/BaseLayout.astro ← <head>, SEO, шрифти
```

## Дизайн-система

Усі значення — в `src/styles/tokens.css`. У компонентах **лише `var(--…)`**, жодних hex чи «магічних» px.

**Брейкпоінти (mobile-first):** `40em` (640) · `48em` (768, планшет — дві колонки в «Про автора», «Відгуках» і «Для кого») · `64em` (1024, десктоп).

**Fluid-шкала.** Розміри шрифтів і відступів плавно інтерполюються між макетами 390px і 1440px через `clamp()`, тому між брейкпоінтами немає стрибків.

| Токен | Mobile → Desktop | Де |
|---|---|---|
| `--fs-hero` | 64 → 104 | H1 |
| `--fs-h2` | 38 → 58 | заголовки секцій |
| `--fs-stat` | 32 → 46 | цифри |
| `--fs-h3-lg` / `--fs-h3` | 26 → 30 / 22 → 26 | підзаголовки / картки |
| `--fs-lead` / `--fs-body-lg` / `--fs-body` | 17→21 / 16→19 / 16→17 | текст |
| `--section-space` | 64 → 132 | вертикальний ритм між секціями |
| `--stack-lg` | 24 → 44 | заголовок секції → контент |
| `--card-pad` | 22 → 34 | внутрішній відступ карток |
| `--grid-gap` | 12 → 22 | між картками |

**Кольори:** світла палітра — слонова кістка + алий + антична охра. Фон `--color-bg` / `--color-bg-deep`, поверхні `--color-surface*`, акценти `--color-accent` (алий: CTA, ціни, курсив у заголовках, виділені пункти тарифів) і `--color-accent-2` (охра: overline, іконки, лінії, сертифікат), текст від `--color-text` до `--color-text-faint`. Імена семантичні — щоб змінити палітру, достатньо правити `tokens.css`. Усі пари текст/фон проходять WCAG AA.

**Декор:** `components/decor/Glow.astro` — кругла м'яка підсвітка (алий або золото), позиція й діаметр через пропси; `components/decor/CardFan.astro` — віяло з трьох карт сорочкою догори (hero за фото, «Контакти»). Обидва `aria-hidden` і лежать під контентом через `isolation` на `.section`.

**Правила:**
- Кожна секція = `.section` + `.container`, заголовок — `<SectionHeading>` (overline + h2 з золотим курсивом).
- Кнопки — тільки `<Button>` (`primary` / `ghost`), висота 54px, зона дотику ≥ 44px.
- Нова секція → новий файл у `components/sections/`, тексти → `data/content.ts`.
