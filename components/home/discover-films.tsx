"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { GalleryHorizontal, LayoutGrid, List } from "lucide-react";
import { FILMS, type Film } from "@/data/flims";
import { FilmCard } from "@/components/home/film-card";
import { FilmCarousel } from "@/components/home/film-carousel";
import { FilmListItem } from "@/components/home/film-list-item";
import { FilmPagination } from "@/components/home/film-pagination";
import { SelectField } from "@/components/home/select-field";
import { LoadingSpinner } from "@/components/loading-spinner";

type ViewMode = "list" | "grid" | "slide";
type SortOption = "highest" | "newest" | "title";

const PAGE_SIZE = 6;

const GENRES = ["All genres", ...Array.from(new Set(FILMS.map((f) => f.genre)))];
const YEARS = [
    "All years",
    ...Array.from(new Set(FILMS.map((f) => f.year)))
        .sort((a, b) => b - a)
        .map(String),
];
const SORT_OPTIONS = [
    { label: "Highest rated", value: "highest" },
    { label: "Newest first", value: "newest" },
    { label: "Title A–Z", value: "title" },
];
const VIEW_BUTTONS = [
    { id: "list", label: "List view", Icon: List },
    { id: "grid", label: "Grid view", Icon: LayoutGrid },
    { id: "slide", label: "Slide view", Icon: GalleryHorizontal },
] as const;

const sortFilms = (films: Film[], sortBy: SortOption) => {
    return [...films].sort((a, b) => {
        if (sortBy === "newest") return b.year - a.year;
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return (b.rating ?? -1) - (a.rating ?? -1);
    });
};

export const DiscoverFilms = ({ defaultView = "list" }: { defaultView?: ViewMode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const viewParam = searchParams.get("view");
    const view: ViewMode = viewParam === "list" || viewParam === "grid" || viewParam === "slide" ? viewParam : defaultView;

    const setView = (nextView: ViewMode) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("view", nextView);
        startTransition(() => {
            router.replace(`${pathname}?${params.toString()}`, { scroll: false });
        });
    };

    const [genre, setGenre] = useState("All genres");
    const [year, setYear] = useState("All years");
    const [sortBy, setSortBy] = useState<SortOption>("highest");
    const [page, setPage] = useState(1);

    const filteredFilms = sortFilms(
        FILMS.filter((film) => {
            const matchesGenre = genre === "All genres" || film.genre === genre;
            const matchesYear = year === "All years" || String(film.year) === year;
            return matchesGenre && matchesYear;
        }),
        sortBy,
    );

    const totalPages = Math.max(1, Math.ceil(filteredFilms.length / PAGE_SIZE));
    const currentPage = Math.min(page, totalPages);
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const pagedFilms = filteredFilms.slice(startIndex, startIndex + PAGE_SIZE);

    return (
        <section aria-labelledby="discover-heading" className="w-full py-10 sm:py-12">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-14">
                <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-5 lg:flex lg:items-end lg:justify-between">
                    <div className="col-start-1 row-start-1">
                        <h2 id="discover-heading" className="font-serif text-[32px] leading-tight font-normal text-foreground sm:text-[36px]">
                            Discover films
                        </h2>
                        {view === "slide" && <p className="mt-1 font-sans text-[13px] text-[#6B645C]">Auto-looping reel · Hover to pause</p>}
                    </div>

                    <div className="col-span-2 row-start-2 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-end lg:order-2 lg:ml-auto">
                        <SelectField
                            label="Genre"
                            value={genre}
                            options={GENRES}
                            onChange={(value) => {
                                setGenre(value);
                                setPage(1);
                            }}
                        />
                        <SelectField
                            label="Release year"
                            value={year}
                            options={YEARS}
                            minWidthClass="sm:min-w-[120px]"
                            onChange={(value) => {
                                setYear(value);
                                setPage(1);
                            }}
                        />
                        <SelectField
                            label="Sort"
                            value={sortBy}
                            options={SORT_OPTIONS}
                            minWidthClass="sm:min-w-[140px]"
                            className="col-span-2 sm:col-span-1"
                            onChange={(value) => {
                                setSortBy(value as SortOption);
                                setPage(1);
                            }}
                        />
                    </div>

                    <div role="group" aria-label="Film view mode" className="col-start-2 row-start-1 flex h-9 items-center justify-self-end rounded-sm border border-[#DED6C9] bg-[#FAF8F4] p-0.5 lg:order-3">
                        {VIEW_BUTTONS.map(({ id, label, Icon }) => (
                            <button key={id} type="button" aria-label={label} aria-pressed={view === id} onClick={() => setView(id)} className={`flex size-7.5 items-center justify-center rounded-sm transition-colors ${view === id ? "bg-[#A63D2F] text-white" : "text-[#6B645C] hover:text-foreground"}`}>
                                <Icon className="size-3.5" />
                            </button>
                        ))}
                    </div>
                </div>

                {isPending ? (
                    <LoadingSpinner label="Loading films..." className="mt-6 border-t border-[#DED6C9]" />
                ) : filteredFilms.length === 0 ? (
                    <div className="mt-8 border-t border-b border-[#DED6C9] py-12 text-center font-sans text-[14px] text-[#6B645C]">No films match the selected filters.</div>
                ) : (
                    <>
                        {view === "list" && (
                            <div className="mt-6 border-t border-[#DED6C9]">
                                {pagedFilms.map((film) => (
                                    <FilmListItem key={film.id} film={film} />
                                ))}
                            </div>
                        )}

                        {view === "grid" && (
                            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {pagedFilms.map((film) => (
                                    <FilmCard key={film.id} film={film} />
                                ))}
                            </div>
                        )}

                        {view === "slide" && <FilmCarousel key={`${genre}-${year}-${sortBy}`} films={filteredFilms} />}

                        {view !== "slide" && <FilmPagination currentPage={currentPage} totalPages={totalPages} startItem={startIndex + 1} endItem={Math.min(startIndex + PAGE_SIZE, filteredFilms.length)} totalItems={filteredFilms.length} onPageChange={setPage} />}
                    </>
                )}
            </div>
        </section>
    );
};

export default DiscoverFilms;
