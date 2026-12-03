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
        return {
            title: "Film Not Found",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const ogImage = film.slug === "the-quiet-harbor" ? "/Figure.png" : film.image;

    return {
        title: film.title,
        description: film.synopsis,
        alternates: {
            canonical: `/films/${film.slug}`,
        },
        openGraph: {
            type: "article",
            title: `${film.title} (${film.year}) · Second Take`,
            description: film.synopsis,
            url: `/films/${film.slug}`,
            images: [
                {
                    url: ogImage,
                    alt: `${film.title} film still`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: `${film.title} (${film.year}) · Second Take`,
            description: film.synopsis,
            images: [ogImage],
        },
    };
};

const FilmDetailContent = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const film = getFilmBySlug(slug);

    if (!film) {
        notFound();
    }

    const imageUrl = film.slug === "the-quiet-harbor" ? "https://second-take-frontend.vercel.app/Figure.png" : `https://second-take-frontend.vercel.app${film.image}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Movie",
        name: film.title,
        datePublished: String(film.year),
        genre: film.genre,
        description: film.synopsis,
        image: imageUrl,
        url: `https://second-take-frontend.vercel.app/films/${film.slug}`,
        ...(film.rating !== null && {
            aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: film.rating,
                bestRating: 5,
                worstRating: 1,
                ratingCount: Math.max(1, film.reviews.length),
            },
        }),
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
