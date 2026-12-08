# Pixels design system

Extracted from the page HTML and compiled CSS of pixels.prebuiltui.com (Next.js, Tailwind CSS v4, Framer Motion, Lucide icons). Every value below is read from that source unless marked **not in source**.

## 1. Principles

- Pure black canvas with one accent: hot pink. Everything else is slate.
- Depth comes from borders, tinted fills and blurred pink glows. There are no box shadows anywhere.
- Buttons and pills are fully rounded. Cards are 12px. Inputs are 8px.
- One typeface, Poppins, with small type (14px body) and generous spacing.
- Motion is entrance-only: elements fade in while sliding up as they scroll into view.

## 2. Typography

**Family:** Poppins, loaded with next/font at weights 400, 500, 600 and 700 (latin, latin-ext and devanagari subsets), `font-display: swap`. Fallback is Arial with size-adjust 112.16%, ascent 93.62%, descent 31.21%, line-gap 8.92%. Variable: `--font-poppins`. Body uses antialiased smoothing.

| Role | Size / line height | Weight | Color | Notes |
|---|---|---|---|---|
| Body (default) | 14px / 20px (text-sm) | 400 | #fff | `body` |
| Hero H1 | 48px / 68px, from md 60px / 84px | 500 | #fff | centered, max-w-2xl |
| Section H3 | 30px / 36px (text-3xl) | 600 | #fff | centered, mt-4 |
| Highlight H3 | 24px / 30px | 500 | slate-300 | feature split block |
| CTA banner H1 | 36px / 40px, from md 46px / 60px | 600 | gradient text | white to pink-400 |
| Hero paragraph | 16px / 24px (text-base) | 400 | slate-200 | max-w-lg, mt-6, centered |
| Section subtext | 14px | 400 | slate-300 | max-w-xl, mt-2, centered |
| Lead paragraph | 18px / 28px (text-lg) | 400 | slate-300 | max-w-3xl, left aligned |
| Card title | 16px (text-base) | 500 | #fff | |
| Card body | 14px | 400 | slate-400 | line-clamp-2 |
| Price | 30px / 36px | 600 | #fff | unit is 14px, 400, gray-500 |
| Section pill label | 14px | 500 | pink-600 | see Components |
| Footer text | 13px | 400 | gray-500 | headings slate-100, 600 |

Text selection: background pink-600, text white.

## 3. Color

### Accent (pink)
| Token | Hex | Use |
|---|---|---|
| pink-100 | #fce7f3 | announcement pill text |
| pink-200 | #fccee8 | announcement pill fill at 15% |
| pink-300 | #fda5d5 | headline gradient end |
| pink-400 | #fb64b6 | featured badge, CTA gradient end, icon gradient end |
| pink-500 | #f6339a | headline gradient start, pricing button, hover and focus accents |
| pink-600 | #e30076 | primary buttons, section labels, check icons, links, selection |
| pink-700 | #c4005c | primary button hover, link hover |
| pink-800 | #a2004c | NEW badge fill, pill border |
| pink-900 | #861043 | secondary button border, CTA banner gradient start |
| pink-950 | #510424 | pricing cards, CTA banner gradient end, tinted fills |

Icon gradient stops are `#E60076` to `#FB64B6`, top to bottom.

### Neutrals
| Token | Hex | Use |
|---|---|---|
| black | #000 | page background |
| white | #fff | default text |
| slate-100 | #f1f5f9 | footer headings |
| slate-200 | #e2e8f0 | hero paragraph, white button hover |
| slate-300 | #cad5e2 | secondary text, form text, list items |
| slate-400 | #90a1b9 | muted text, card body |
| slate-500 | #62748e | defined, not used on the home page |
| slate-700 | #314158 | input borders |
| slate-800 | #1d293d | card borders, text on white button |
| slate-950 | #020618 | feature card fill |
| gray-500 | #6a7282 | price unit, footer text |

Translucent fills: `pink-950/30`, `pink-950/70`, `pink-950/50` (hover), `pink-500/40` (glow), `pink-200/15`, `black/40` (mobile menu).

## 4. Spacing, layout and radius

- Base unit 4px (`--spacing: .25rem`).
- Page gutters on every section and the navbar: `px-4` (nav `px-6`), then `md:px-16`, `lg:px-24`, `xl:px-32`.
- Breakpoints: sm 640px, md 768px, lg 1024px, xl 1280px.
- Section rhythm: label pill `mt-28`, heading `mt-4`, subtext `mt-2`, content `mt-16` to `mt-20`. Big blocks (feature split, CTA banner, footer) use `mt-40`. Hero starts at `mt-44`.
- Content widths: 4xl (896px) for the hero image, 5xl (1024px) for feature split, marquee and CTA banner, 2xl (672px) for the form. Cards max 320px.
- Radius: full (buttons, pills, badges), xl 12px (cards), lg 8px (inputs), md 6px (pricing button, close button), 2xl 16px (CTA banner), 15px (hero image), 13px (gradient-border wrapper).

## 5. Components

### Buttons
All use the default transition: 150ms, `cubic-bezier(.4,0,.2,1)`. Hover styles apply only under `@media (hover:hover)`.

| Button | Classes | Hover | Press |
|---|---|---|---|
| Nav CTA | `px-6 py-2.5 bg-pink-600 rounded-full transition-all` | bg pink-700 | `active:scale-95` |
| Hero primary | `h-11 px-7 bg-pink-600 text-white rounded-full` | bg pink-700 (no transition class, so instant) | none |
| Hero secondary | `h-11 px-6 flex gap-2 border border-pink-900 rounded-full transition` with a 24px Lucide video icon, stroke 1 | bg pink-950/50 | none |
| Pricing | `w-full py-2.5 rounded-md font-medium mt-7 transition-all bg-pink-500` | bg pink-600 | none |
| Pricing, featured | same, `bg-white text-pink-600` | bg slate-200 | none |
| Form submit | `w-max flex gap-2 px-10 py-3 bg-pink-600 text-white rounded-full` plus arrow-right size-5 | bg pink-700 | none |
| CTA banner | `px-12 py-3 text-sm text-slate-800 bg-white rounded-full` | bg slate-200 | none |
| Mobile close | `size-10 p-1 rounded-md bg-pink-600 transition` | bg pink-700 | `active:ring-3 active:ring-white` |
| Menu icon | 26px Lucide menu | none | `active:scale-90 transition` |

### Links
- Nav links: `hover:text-pink-500 transition`, gap-8.
- Footer links: `hover:text-pink-600 transition`. Social icons: size-5, `hover:text-pink-500`.
- Text link with arrow: `text-pink-600 hover:text-pink-700 transition`, icon size-5 that moves `translate-x-0.5` on group hover over 300ms.

### Navbar
Fixed, `top-0 z-50`, full width, `py-4`, `backdrop-blur` (8px) with no background fill. Logo height 34px. Mobile menu is a full-screen overlay (`z-100`, `bg-black/40 backdrop-blur`, centered links at 18px, gap-8) that slides in from the left with `duration-400`.

### Announcement pill (above hero)
`rounded-full p-1 pr-3 mt-44 text-pink-100 bg-pink-200/15`, containing a `NEW` badge (`bg-pink-800 text-white text-xs px-3.5 py-1 rounded-full`) and text plus a 16px chevron that nudges 2px right on hover.

### Hero
A pink glow sits behind: `absolute top-30 left-1/4 size-72 bg-pink-600 blur-[300px] -z-10`. Headline ends with a highlighted phrase using `.move-gradient`: `px-3 rounded-xl text-nowrap`, background `linear-gradient(to right, pink-500, pink-300)`, size 200% 100%, animation `5s infinite movegradient` (background-position 0% to 100% to 0%). The text stays white on top of the moving gradient. Below: a trust row of three items (check icon size-5 pink-600 plus slate-400 text, gap-14 on md), then the screenshot in a figure with `perspective: 800px`, `rounded-[15px]`.

### Section header
Pill label `font-medium text-pink-600 px-10 py-2 rounded-full bg-pink-950/70 border border-pink-800 w-max mx-auto`, then H3, then subtext. Same pattern for Features, Testimonials, Pricing and Contact.

### Feature card
`p-6 rounded-xl space-y-4 border border-slate-800 bg-slate-950 max-w-80`. A 34px gradient-stroke icon (stroke 1.5) sits on top, then title and a two-line description with `pb-4`. The highlighted card is wrapped in `p-px rounded-[13px] bg-linear-to-br from-pink-600 to-slate-800` to create a gradient border. Cards sit in a centered flex-wrap with gap-6 (md: gap-4). A soft glow sits behind the feature split: `size-100 bg-pink-500/40 blur-3xl rounded-full -z-50`.

### Pricing card
`w-72 text-center border border-pink-950 p-6 pb-16 rounded-xl`. Standard fill is `bg-pink-950/30`. The featured card uses `bg-pink-950 relative` and a badge `absolute -top-3.5 left-3.5 px-3 py-1 text-sm bg-pink-400 rounded-full`. Feature list: `text-slate-300 mt-6 space-y-2`, each row `flex gap-2` with a size-4.5 check in pink-600. Cards sit in a flex-wrap with gap-8, `mt-20`.

### Form
Grid `sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl text-slate-300 mt-16`. Labels are `mb-2 font-medium`. Inputs are wrapped in `flex items-center pl-3 rounded-lg border border-slate-700 focus-within:border-pink-500` with a size-5 icon and `w-full p-3 outline-none`. The textarea has 8 rows, `resize-none`, `focus:border-pink-500`. Focus is shown only by the border turning pink, so add a visible focus style if you need stronger accessibility.

### CTA banner
`max-w-5xl mt-40 py-16 md:pl-20 p-6 rounded-2xl bg-linear-to-b from-pink-900 to-pink-950`. The heading and subline use `bg-linear-to-r from-white to-pink-400 text-transparent bg-clip-text`. White button on the right.

### Testimonial marquee
Two rows in `max-w-5xl`, auto-scrolling in opposite directions at speed 25, with black edge fades (`gradientColor #000`). Each item has avatar, name, handle, date and quote. **Card styling is not in the home-page CSS (it lives in the component), so confirm it from the component file.**

### Footer
`mt-40 py-6 text-[13px] text-gray-500`, same gutters. Left: 32px logo and three link columns (gap-10, md: gap-35). Right: tagline (max-w-60), social icons, copyright, right aligned on md and centered on mobile.

## 6. Motion

Library: Framer Motion. Observed starting states (opacity 0 plus offset) which animate to opacity 1 and no offset:

| Element | Start offset |
|---|---|
| Navbar | y -100px |
| Announcement pill | y -20px |
| Hero H1, paragraph, button row | y 50px |
| Trust row items | y 30px |
| Hero image | y 150px |
| Section pill, H3, subtext | y 120px |
| Feature cards, lead text, feature images, pricing cards, form fields, submit | y 150px |
| CTA banner | y 150px, with inner H1, paragraph and button at y 80px |
| Footer left and right blocks | x -150px and x +150px |

CSS motion:
- `movegradient` 5s infinite on the hero highlight.
- Default hover transition 150ms, with 300ms for arrow and image nudges (`translate-x-0.5`, `-translate-y-0.5`) and 500ms on the desktop nav link container.
- Mobile menu slide 400ms.
- Press feedback: `scale 95%` (button) and `scale 90%` (icon).

**Not in source:** Framer Motion durations, easings, delays and stagger live in the JS chunks. Until you confirm them, use `duration 0.5s`, `ease: easeOut`, a 0.1s stagger between siblings, and `whileInView` with `once: true`. Respect `prefers-reduced-motion` by dropping the offsets.

## 7. Icons and imagery

- Lucide, 24px viewBox, stroke 2, rounded caps and joins. Use size-5 inline and size-4.5 in lists.
- Feature icons are custom 34px outline SVGs with the pink gradient stroke at 1.5.
- Hero and feature visuals are product screenshots with rounded corners. No shadows.

## 8. Voice

Short, plain and parallel: "No complexity. No noise." Labels are sentence case. Buttons: "Get started", "Watch demo", "Start free trial", "Submit". Section structure is label, headline, one supporting sentence.

## 9. Tailwind v4 tokens (drop into `globals.css`)

```css
@import "tailwindcss";

@theme {
  --font-poppins: "Poppins", sans-serif;
  --color-pink-100: #fce7f3;
  --color-pink-200: #fccee8;
  --color-pink-300: #fda5d5;
  --color-pink-400: #fb64b6;
  --color-pink-500: #f6339a;
  --color-pink-600: #e30076;
  --color-pink-700: #c4005c;
  --color-pink-800: #a2004c;
  --color-pink-900: #861043;
  --color-pink-950: #510424;
  --color-slate-300: #cad5e2;
  --color-slate-400: #90a1b9;
  --color-slate-700: #314158;
  --color-slate-800: #1d293d;
  --color-slate-950: #020618;
  --color-gray-500: #6a7282;
}

body {
  background-color: #000;
  font-family: var(--font-poppins);
  font-size: .875rem;
  line-height: 1.25rem;
  color: #fff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
body::selection { background-color: var(--color-pink-600); color: #fff; }
button { cursor: pointer; }

.move-gradient {
  background-image: linear-gradient(to right, var(--color-pink-500), var(--color-pink-300));
  background-size: 200% 100%;
  animation: movegradient 5s infinite;
}
@keyframes movegradient {
  0% { background-position: 0%; }
  50% { background-position: 100%; }
  100% { background-position: 0%; }
}
```

Font loading (Next.js):

```tsx
import { Poppins } from "next/font/google";
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
// <html className={poppins.variable}>
```

Reusable entrance (Framer Motion):

```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, ease: "easeOut" }}
/>
```

## 10. Checklist for new pages

1. Black background, white text, Poppins 14px.
2. Pink-600 for the single primary action per section; hover pink-700.
3. Slate-300 or slate-400 for all secondary text.
4. Cards: slate-800 border on slate-950 for neutral, pink-950 fills for pricing or featured.
5. No shadows. Use border, tint or blur glow.
6. Section header is always pill, H3, one sentence.
7. Entrance animation on every block, offset between 30px and 150px, once only.
