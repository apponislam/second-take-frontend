# Second Take

**Second Take** is an editorial film discovery and review web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

**Live Demo:** [https://second-take-frontend.vercel.app/](https://second-take-frontend.vercel.app/)

---

## About the Project

Second Take is designed as a calm, print-inspired film journal where visitors can browse curated cinema picks, switch between multiple catalog layouts, and read structured reviews without clutter.

The application pairs an editorial home showcase with a reusable film discovery system (`List`, `Grid`, and `Slide` views), URL-synced view state, live filtering and sorting, and statically prerendered film detail pages with category score breakdowns and spoiler controls.

---

## Key Features & How It Works

### 1. Editorial Home & Sticky Header
- **Sticky Navigation (`components/header.tsx`)**: Remains pinned while scrolling with smooth height, backdrop blur, and brand-scale transitions, using scroll hysteresis (`y > 40` / `y < 10`) to prevent layout flicker.
- **Editor's Pick Hero (`components/home/hero-area.tsx`)**: Highlights the featured film (*The Quiet Harbor*) with metadata (`year · genre · duration`), a fractional SVG star rating, synopsis, and a direct CTA to `/films/the-quiet-harbor`. On mobile, the still image sits between the title/metadata and synopsis with a full-width CTA.

### 2. Three-Mode Film Discovery (`?view=list | grid | slide`)
Available on both the home page (`/`) and the dedicated catalog page (`/films`):
- **List View**: Compact horizontal rows displaying a still thumbnail, title, year, genre, and star rating (or `Unrated`).
- **Grid View**: Responsive 1 / 2 / 3-column grid of ticket-notched cards with framed stills and smooth card-wide hover transitions.
- **Slide View**: Infinite, auto-looping horizontal reel (`3.5s` interval) that pauses on hover, supports manual prev/next and dot controls, and shows a peeking next card on mobile and desktop.
- **URL Query Sync**: The active layout persists in the `?view=` search parameter (defaulting to `list`) inside a `<Suspense>` boundary with a reusable `LoadingSpinner` shown during transitions.

### 3. Filtering, Sorting & Pagination
- **Filters**: Filter the catalog by **Genre** (`Drama`, `Comedy`) and **Release year** (`2023`–`2026`).
- **Sorting**: Sort by **Highest rated**, **Newest first**, or **Title A–Z** (with unrated films placed last when sorting by rating).
- **Pagination**: Displays `6` films per page in List and Grid views (`18` total entries across 3 pages) with mobile-friendly compact arrow controls and numbered desktop buttons.

### 4. Film Detail & Reviews (`/films/[slug]`)
- **Detail Hero**: Shows the film title, release year, genre, runtime, still image, full synopsis, and a **Back to films** link.
- **Reviews Panel**: Displays the aggregate star rating, total scored review count, author attribution, review headline, **Story / Performances / Visuals** sub-ratings, full review text, and an interactive **Show spoilers / Hide spoilers** toggle.
- **Next.js 16 Compatibility**: Uses `generateStaticParams`, cached `generateMetadata` (`"use cache"`), and a `<Suspense>` boundary around async `params` resolution for `cacheComponents: true`.

### 5. Global 404 Page
- Unmatched routes and unknown `/films/[slug]` slugs render a centered, headerless `404` page (`app/not-found.tsx`) with quick links back to `/` and `/films`.

---

## Data Model

Film and review data lives in [`data/flims.ts`](data/flims.ts) using typed interfaces:

- **`Film`**: `id`, `slug`, `title`, `year`, `genre`, `duration`, `rating` (`number | null` for `Unrated`), `image`, `featured`, `ctaLabel`, `synopsis`, and `reviews`.
- **`FilmReview`**: `id`, `author`, `title`, `story`, `performances`, `visuals`, `body`, and `spoiler`.

To add a new film or review, append an entry to `BASE_FILMS` in `data/flims.ts` and place its still image inside `public/`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16.5.0](https://nextjs.org/) (App Router, Turbopack, `cacheComponents`, `partialPrefetching`) |
| UI Library | React `19.3.1`, TypeScript `^5` |
| Styling | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `tw-animate-css` |
| Components & Icons | `shadcn` (`^4.24.0`), `@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react` |
| Typography | `Instrument_Serif` & `Geist` via `next/font/google` |
| Code Quality | ESLint `^10` (`eslint-config-next`) |

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page with Editor's Pick hero and `DiscoverFilms` |
| `/films` | Standalone film discovery page (`?view=list\|grid\|slide`) |
| `/films/[slug]` | Individual film detail and review page (e.g., `/films/the-quiet-harbor`) |
| `*` | Centered 404 page without the site header |

---

## Project Structure

```text
├── app/
│   ├── films/
│   │   ├── [slug]/page.tsx       # Dynamic film detail & reviews route
│   │   └── page.tsx              # Films catalog route
│   ├── globals.css               # Tailwind theme tokens, star animations & base styles
│   ├── layout.tsx                # Root layout, Google Fonts & sticky Header
│   ├── not-found.tsx             # Global headerless 404 page
│   └── page.tsx                  # Home route
├── components/
│   ├── films/
│   │   ├── film-detail-hero.tsx  # Film detail hero & back button
│   │   └── film-reviews.tsx      # Review summary, sub-scores & spoiler toggle
│   ├── home/
│   │   ├── discover-films.tsx    # Query-synced view switcher, filters & sorting
│   │   ├── film-card.tsx         # Notched card for Grid & Slide views
│   │   ├── film-carousel.tsx     # Infinite auto-looping reel
│   │   ├── film-list-item.tsx    # Row component for List view
│   │   ├── film-pagination.tsx   # Responsive pagination controls
│   │   ├── hero-area.tsx         # Home Editor's Pick showcase
│   │   └── select-field.tsx      # Reusable labeled select dropdown
│   ├── ui/
│   │   └── button.tsx            # Base UI + CVA button variants
│   ├── header.tsx                # Sticky header with scroll animation
│   ├── loading-spinner.tsx       # Reusable Suspense & transition spinner
│   └── star-rating.tsx           # Fractional SVG star rating component
├── data/
│   └── flims.ts                  # Typed film & review dataset
├── public/                       # Film still assets (Figure.png, pic1.png–pic6.png)
├── next.config.ts                # Next.js configuration
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm**

### Local Development

```bash
git clone https://github.com/apponislam/second-take-frontend.git
cd second-take-frontend
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run TypeScript type checking |

---

## Deployment

Hosted on **Vercel**: [https://second-take-frontend.vercel.app/](https://second-take-frontend.vercel.app/)
