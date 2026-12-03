"use client";

import { useState } from "react";
import { StarRating } from "@/components/star-rating";
import type { Film } from "@/data/flims";

export const FilmReviews = ({ film }: { film: Film }) => {
    const [openSpoilers, setOpenSpoilers] = useState<Record<string, boolean>>({});
    const reviewCount = film.reviews.length;

    const toggleSpoiler = (reviewId: string) => {
        setOpenSpoilers((prev) => ({
            ...prev,
            [reviewId]: !prev[reviewId],
        }));
    };

    return (
        <section aria-labelledby="reviews-heading" className="w-full pb-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-14">
                <div className="border border-[#DED6C9] bg-[#FAF8F4] p-6 sm:p-8 lg:p-10">
                    <h2 id="reviews-heading" className="border-b border-[#DED6C9] pb-4 font-serif text-[28px] leading-tight font-normal text-foreground sm:text-[32px] lg:border-b-0 lg:pb-0">
                        Reviews
                    </h2>

                    {reviewCount === 0 ? (
                        <p className="mt-6 font-sans text-[14px] text-[#6B645C]">No scored reviews yet for this film.</p>
                    ) : (
                        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-10">
                            <div className="border-b border-[#DED6C9] pb-6 lg:col-span-4 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
                                <StarRating rating={film.rating ?? 0} starClassName="size-5" className="gap-1.5" />
                                <p className="mt-2.5 font-sans text-[13px] text-[#6B645C]">
                                    Based on {reviewCount} scored {reviewCount === 1 ? "review" : "reviews"}
                                </p>
                            </div>

                            <div className="space-y-8 lg:col-span-8">
                                {film.reviews.map((review) => {
                                    const isSpoilerOpen = Boolean(openSpoilers[review.id]);
                                    const breakdown = [
                                        { label: "Story", score: review.story },
                                        { label: "Performances", score: review.performances },
                                        { label: "Visuals", score: review.visuals },
                                    ];

                                    return (
                                        <article key={review.id}>
                                            <p className="font-sans text-[12px] font-medium text-[#A63D2F]">{review.author}</p>

                                            <h3 className="mt-1 font-serif text-[24px] leading-snug font-normal text-foreground sm:text-[26px]">{review.title}</h3>

                                            <div className="mt-4 flex flex-col gap-2.5 border-t border-b border-[#DED6C9] py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                                                {breakdown.map(({ label, score }) => (
                                                    <div key={label} className="flex items-center gap-2.5">
                                                        <span className="font-sans text-[12px] text-[#6B645C]">{label}</span>
                                                        <StarRating rating={score} />
                                                    </div>
                                                ))}
                                            </div>

                                            <p className="mt-5 font-sans text-[14px] leading-[1.65] text-[#5C554D] sm:text-[15px]">{review.body}</p>

                                            {isSpoilerOpen && (
                                                <div className="mt-4 border border-[#DED6C9] bg-[#EFEAE0]/70 px-4 py-3 font-sans text-[13px] leading-[1.6] text-[#5C554D]">
                                                    <span className="font-medium text-[#A63D2F]">Spoiler: </span>
                                                    {review.spoiler}
                                                </div>
                                            )}

                                            <button type="button" aria-expanded={isSpoilerOpen} onClick={() => toggleSpoiler(review.id)} className="mt-6 inline-flex h-9 w-full items-center justify-center rounded-sm border border-[#DED6C9] bg-[#FAF8F4] px-4 font-sans text-[12px] font-medium text-foreground transition-colors duration-300 ease-out hover:border-[#C9BEB0] hover:bg-[#EFEAE0] sm:w-auto">
                                                {isSpoilerOpen ? "Hide spoilers" : "Show spoilers"}
                                            </button>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default FilmReviews;
