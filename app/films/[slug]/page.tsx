import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FILM_SLUGS, getFilmBySlug } from "@/data/flims";
import { FilmDetailHero } from "@/components/films/film-detail-hero";
import { FilmReviews } from "@/components/films/film-reviews";
import { LoadingSpinner } from "@/components/loading-spinner";

export const generateStaticParams = () => FILM_SLUGS.map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
    "use cache";
    const { slug } = await params;
    const film = getFilmBySlug(slug);

    if (!film) {
        return { title: "Film Not Found · Second Take" };
    }

    return {
        title: `${film.title} · Second Take`,
        description: film.synopsis,
    };
};

const FilmDetailContent = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const film = getFilmBySlug(slug);

    if (!film) {
        notFound();
    }

    return (
        <>
            <FilmDetailHero film={film} />
            <FilmReviews film={film} />
        </>
    );
};

const FilmDetailPage = ({ params }: { params: Promise<{ slug: string }> }) => {
    return (
        <Suspense fallback={<LoadingSpinner label="Loading film..." className="py-24" />}>
            <FilmDetailContent params={params} />
        </Suspense>
    );
};

export default FilmDetailPage;
