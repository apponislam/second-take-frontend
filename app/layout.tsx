import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/header";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
    variable: "--font-instrument-serif",
    weight: "400",
    style: ["normal", "italic"],
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://second-take-frontend.vercel.app"),
    title: {
        default: "Second Take — Curated Film Discovery & Reviews",
        template: "%s · Second Take",
    },
    description: "An editorial film discovery and review journal. Explore curated cinema picks, filter by genre or release year, and read thoughtful scored reviews.",
    applicationName: "Second Take",
    keywords: ["Second Take", "film reviews", "cinema", "indie films", "movie ratings", "film journal"],
    authors: [{ name: "Second Take" }],
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        siteName: "Second Take",
        title: "Second Take — Curated Film Discovery & Reviews",
        description: "An editorial film discovery and review journal. Explore curated cinema picks and thoughtful scored reviews.",
        images: [
            {
                url: "/Figure.png",
                width: 624,
                height: 391,
                alt: "Second Take — Curated Film Discovery & Reviews",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Second Take — Curated Film Discovery & Reviews",
        description: "An editorial film discovery and review journal. Explore curated cinema picks and thoughtful scored reviews.",
        images: ["/Figure.png"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col" suppressHydrationWarning>
                <Header />
                <main className="flex flex-1 flex-col">{children}</main>
            </body>
        </html>
    );
}
