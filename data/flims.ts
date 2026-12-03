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
  },
];

export const FILMS: Film[] = Array.from({ length: 3 }, (_, groupIndex) =>
  BASE_FILMS.map((film, itemIndex) => ({
    ...film,
    id: `${film.slug}-${groupIndex + 1}-${itemIndex + 1}`,
    featured: groupIndex === 0 && Boolean(film.featured),
  }))
).flat();
