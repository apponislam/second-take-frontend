import { Suspense } from "react";
import { HeroArea } from "@/components/home/hero-area";
import { DiscoverFilms } from "@/components/home/discover-films";
import { LoadingSpinner } from "@/components/loading-spinner";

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
