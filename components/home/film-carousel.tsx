"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Film } from "@/data/flims";
import { FilmCard } from "@/components/home/film-card";

export const FilmCarousel = ({ films }: { films: Film[] }) => {
    const [trackIndex, setTrackIndex] = useState(6);
    const [isAnimating, setIsAnimating] = useState(true);
    const [paused, setPaused] = useState(false);

    const baseSlides =
        films.length === 0
            ? []
            : films.length >= 6
              ? films.slice(0, 6)
              : Array.from({ length: Math.ceil(6 / films.length) }, () => films)
                    .flat()
                    .slice(0, 6);

    const slideCount = baseSlides.length;
    const extendedSlides = slideCount > 0 ? [...baseSlides, ...baseSlides, ...baseSlides] : [];

    const dotCount = Math.min(4, films.length);
    const activeDot = dotCount > 0 ? ((trackIndex % dotCount) + dotCount) % dotCount : 0;

    useEffect(() => {
        if (paused || slideCount <= 1) return;

        const timer = setInterval(() => {
            setIsAnimating(true);
            setTrackIndex((prev) => Math.min(extendedSlides.length - 1, prev + 1));
        }, 3500);

        return () => clearInterval(timer);
    }, [paused, slideCount, extendedSlides.length]);

    const moveSlide = (delta: number) => {
        if (slideCount <= 1) return;
        setIsAnimating(true);
        setTrackIndex((prev) => Math.max(0, Math.min(extendedSlides.length - 1, prev + delta)));
    };

    const handleTrackTransitionEnd = () => {
        if (slideCount === 0) return;
        if (trackIndex >= slideCount * 2 || trackIndex < slideCount) {
            setIsAnimating(false);
            setTrackIndex(slideCount + (((trackIndex % slideCount) + slideCount) % slideCount));
        }
    };

    return (
        <div className="relative mt-6 border-t border-b border-[#DED6C9] pt-7 pb-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="relative flex items-center">
                <button type="button" aria-label="Previous film" onClick={() => moveSlide(-1)} className="hidden size-9 items-center justify-center rounded-sm border border-[#DED6C9] bg-[#FAF8F4] text-foreground transition-colors hover:border-[#C9BEB0] sm:absolute sm:-left-12 sm:flex">
                    <ChevronLeft className="size-4" />
                </button>

                <div className="w-full overflow-hidden">
                    <div
                        onTransitionEnd={handleTrackTransitionEnd}
                        className={`flex [--slide-step:78%] sm:[--slide-step:50%] lg:[--slide-step:37.5%] ${isAnimating ? "transition-transform duration-500 ease-out motion-reduce:transition-none" : "transition-none"}`}
                        style={{
                            transform: `translateX(calc(-${trackIndex} * var(--slide-step)))`,
                        }}
                    >
                        {extendedSlides.map((film, idx) => (
                            <div key={`${film.id}-copy-${idx}`} className="w-[78%] shrink-0 pr-4 sm:w-1/2 sm:pr-5 lg:w-[37.5%]">
                                <FilmCard film={film} />
                            </div>
                        ))}
                    </div>
                </div>

                <button type="button" aria-label="Next film" onClick={() => moveSlide(1)} className="hidden size-9 items-center justify-center rounded-sm border border-[#DED6C9] bg-[#FAF8F4] text-foreground transition-colors hover:border-[#C9BEB0] sm:absolute sm:-right-12 sm:flex">
                    <ChevronRight className="size-4" />
                </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                    {Array.from({ length: dotCount }, (_, idx) => {
                        const isActive = activeDot === idx;
                        return (
                            <button
                                key={idx}
                                type="button"
                                aria-label={`Go to slide ${idx + 1}`}
                                onClick={() => {
                                    setIsAnimating(true);
                                    setTrackIndex(slideCount + idx);
                                }}
                                className={`h-1 rounded-full transition-all ${isActive ? "w-5 bg-[#A63D2F]" : "w-2 bg-[#D8D0C5] hover:bg-[#C9BEB0]"}`}
                            />
                        );
                    })}
                </div>

                <div className="flex items-center gap-2 sm:hidden">
                    <button type="button" aria-label="Previous film" onClick={() => moveSlide(-1)} className="flex size-8 items-center justify-center rounded-sm border border-[#DED6C9] bg-[#FAF8F4] text-foreground">
                        <ChevronLeft className="size-4" />
                    </button>
                    <button type="button" aria-label="Next film" onClick={() => moveSlide(1)} className="flex size-8 items-center justify-center rounded-sm border border-[#DED6C9] bg-[#FAF8F4] text-foreground">
                        <ChevronRight className="size-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilmCarousel;
