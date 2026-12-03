import { Suspense } from "react";
import { DiscoverFilms } from "@/components/home/discover-films";
import { LoadingSpinner } from "@/components/loading-spinner";

const FilmsPage = () => {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading films..." />}>
      <DiscoverFilms />
    </Suspense>
  );
};

export default FilmsPage;
