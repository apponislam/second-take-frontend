export interface FilmReview {
  id: string;
  author: string;
  title: string;
  story: number;
  performances: number;
  visuals: number;
  body: string;
  spoiler: string;
}

export interface Film {
  id: string;
  slug: string;
  title: string;
  year: number;
  genre: string;
  duration: string;
  rating: number | null;
  image: string;
  featured?: boolean;
  ctaLabel: string;
  synopsis: string;
  reviews: FilmReview[];
}

const BASE_FILMS: Omit<Film, "id">[] = [
  {
    slug: "the-quiet-harbor",
    title: "The Quiet Harbor",
    year: 2026,
    genre: "Drama",
    duration: "104 min",
    rating: 4.5,
    image: "/pic1.png",
    featured: true,
    ctaLabel: "Read review",
    synopsis:
      "Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.",
    reviews: [
      {
        id: "tqh-1",
        author: "Clara Bennett",
        title: "Where the tide keeps secrets",
        story: 4.5,
        performances: 4.5,
        visuals: 3.5,
        body: "With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper's daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.",
        spoiler:
          "The final sealed letter reveals her estranged sister never boarded the ferry—she left it inside the lantern room before starting over up the coast.",
      },
    ],
  },
  {
    slug: "one-stop-away",
    title: "One Stop Away",
    year: 2025,
    genre: "Comedy",
    duration: "96 min",
    rating: 4.5,
    image: "/pic2.png",
    ctaLabel: "View note",
    synopsis:
      "Two lifelong neighbors miss the Tuesday coastal bus and turn a long wait into an afternoon of gentle confessions.",
    reviews: [
      {
        id: "osa-1",
        author: "Julian Vance",
        title: "Warm wit on a windswept bench",
        story: 4.5,
        performances: 5,
        visuals: 4,
        body: "Shot almost entirely inside and around a single painted bus shelter, One Stop Away mines effortless humor from decades of shared history. Every detour in conversation lands with warmth and impeccable timing.",
        spoiler:
          "Neither neighbor actually meant to catch the bus—both had been waiting for an excuse to return a borrowed suitcase.",
      },
    ],
  },
  {
    slug: "lanterns-in-the-rain",
    title: "Lanterns in the Rain",
    year: 2025,
    genre: "Drama",
    duration: "112 min",
    rating: 4.5,
    image: "/pic3.png",
    ctaLabel: "View note",
    synopsis:
      "During a week of monsoon evenings, a restorer pieces together old family photographs in an alleyway studio.",
    reviews: [
      {
        id: "lir-1",
        author: "Mira Sato",
        title: "Warm light on wet cobblestones",
        story: 4,
        performances: 4.5,
        visuals: 5,
        body: "Amber paper lanterns glow against deep rain-washed stone in one of the year's most tactile dramas. Each restored print unlocks a quiet chapter of memory without ever rushing the emotional payoff.",
        spoiler:
          "The blurred figure outside the shop window in the opening frame turns out to be her younger brother returning the missing camera.",
      },
    ],
  },
  {
    slug: "the-evening-ferry",
    title: "The Evening Ferry",
    year: 2024,
    genre: "Drama",
    duration: "98 min",
    rating: 3.5,
    image: "/pic4.png",
    ctaLabel: "View note",
    synopsis:
      "A deckhand working the last winter crossing between island ports helps a passenger deliver an overdue apology.",
    reviews: [
      {
        id: "tef-1",
        author: "Marcus Holloway",
        title: "Steady waters at dusk",
        story: 3.5,
        performances: 4,
        visuals: 4,
        body: "Set across a single twilight voyage, The Evening Ferry trades high melodrama for weathered faces, diesel hum, and open water. Though a few middle beats drift, its final harbor arrival lingers.",
        spoiler:
          "By the time the boat docks, the passenger decides to stay aboard for the return crossing rather than force a reunion.",
      },
    ],
  },
  {
    slug: "table-for-two",
    title: "Table for Two",
    year: 2023,
    genre: "Comedy",
    duration: "91 min",
    rating: 3.5,
    image: "/pic5.png",
    ctaLabel: "View note",
    synopsis:
      "A daughter and her retired father meet every rainy Friday at the same harbor cafe to debate his unlikely new memoir.",
    reviews: [
      {
        id: "tft-1",
        author: "Elena Brooks",
        title: "Coffee, rain, and affectionate sparring",
        story: 3.5,
        performances: 4,
        visuals: 3.5,
        body: "Anchored by two charming lead performances, Table for Two turns cramped cafe seating and fogged-up windows into a cozy showcase for generational banter.",
        spoiler:
          "The father's supposedly fictionalized chapters were actually copied from letters her mother wrote before she passed.",
      },
    ],
  },
  {
    slug: "when-morning-comes",
    title: "When Morning Comes",
    year: 2024,
    genre: "Drama",
    duration: "108 min",
    rating: null,
    image: "/pic6.png",
    ctaLabel: "View note",
    synopsis:
      "Before dawn breaks over a quiet port town, a young musician walks empty cobblestone streets deciding whether to board the morning train.",
    reviews: [],
  },
];

export const FILMS: Film[] = Array.from({ length: 3 }, (_, groupIndex) =>
  BASE_FILMS.map((film, itemIndex) => ({
    ...film,
    id: `${film.slug}-${groupIndex + 1}-${itemIndex + 1}`,
    featured: groupIndex === 0 && Boolean(film.featured),
  }))
).flat();

export const getFilmBySlug = (slug: string) =>
  FILMS.find((film) => film.slug === slug);

export const FILM_SLUGS = BASE_FILMS.map((film) => film.slug);
