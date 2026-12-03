import { Suspense } from "react";
import type { Metadata } from "next";
import { HeroArea } from "@/components/home/hero-area";
import { DiscoverFilms } from "@/components/home/discover-films";
import { LoadingSpinner } from "@/components/loading-spinner";

export const metadata: Metadata = {
    title: {
        absolute: "Second Take — Curated Film Discovery & Reviews",
    },
    description: "Discover curated films including Editor's Pick The Quiet Harbor. Browse in list, grid, or slide view, filter by genre or year, and read thoughtful reviews.",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Second Take — Curated Film Discovery & Reviews",
        description: "Discover curated films including Editor's Pick The Quiet Harbor, filter by genre or year, and read thoughtful reviews.",
        url: "/",
        images: [
            {
                url: "/Figure.png",
                width: 624,
                height: 391,
                alt: "The Quiet Harbor — Editor's Pick on Second Take",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Second Take — Curated Film Discovery & Reviews",
        description: "Discover curated films including Editor's Pick The Quiet Harbor and read thoughtful reviews.",
        images: ["/Figure.png"],
    },
};

export default function Home() {
    return (
        <>
            <HeroArea />
            <Suspense fallback={<LoadingSpinner label="Loading films..." />}>
                <DiscoverFilms />
            </Suspense>
        </>
    );
}
