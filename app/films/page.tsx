import { Suspense } from "react";
import type { Metadata } from "next";
import { DiscoverFilms } from "@/components/home/discover-films";
import { LoadingSpinner } from "@/components/loading-spinner";

export const metadata: Metadata = {
    title: "Films",
    description: "Browse the full Second Take film archive. Filter by genre or release year, sort by rating or title, and switch between list, grid, and slide views.",
    alternates: {
        canonical: "/films",
    },
    openGraph: {
        title: "Films · Second Take",
        description: "Browse the full Second Take film archive by genre, release year, and rating.",
        url: "/films",
        images: [
            {
                url: "/Figure.png",
                width: 624,
                height: 391,
                alt: "Second Take Film Catalog",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Films · Second Take",
        description: "Browse the full Second Take film archive by genre, release year, and rating.",
        images: ["/Figure.png"],
    },
};

const FilmsPage = () => {
    return (
        <Suspense fallback={<LoadingSpinner label="Loading films..." />}>
            <DiscoverFilms />
        </Suspense>
    );
};

export default FilmsPage;
