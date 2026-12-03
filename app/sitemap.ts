import type { MetadataRoute } from "next";
import { FILM_SLUGS } from "@/data/flims";

const BASE_URL = "https://second-take-frontend.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
    const filmRoutes: MetadataRoute.Sitemap = FILM_SLUGS.map((slug) => ({
        url: `${BASE_URL}/films/${slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
    }));

    return [
        {
            url: BASE_URL,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/films`,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        ...filmRoutes,
    ];
}
