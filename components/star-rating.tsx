import { useId } from "react";

const STAR_PATH = "M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z";

export const StarRating = ({ rating }: { rating: number }) => {
    const baseId = useId();
    const clampedRating = Math.max(0, Math.min(5, rating));

    return (
        <div className="flex items-center gap-1" role="img" aria-label={`Rated ${clampedRating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, index) => {
                const fillAmount = Math.max(0, Math.min(1, clampedRating - index));
                const gradientId = `${baseId}-star-${index}`;

                return (
                    <svg key={index} viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
                        {fillAmount > 0 && fillAmount < 1 && (
                            <defs>
                                <linearGradient id={gradientId}>
                                    <stop offset={`${fillAmount * 100}%`} stopColor="#A63D2F" />
                                    <stop offset={`${fillAmount * 100}%`} stopColor="#D8D0C5" />
                                </linearGradient>
                            </defs>
                        )}
                        <path d={STAR_PATH} fill={fillAmount >= 1 ? "#A63D2F" : fillAmount <= 0 ? "#D8D0C5" : `url(#${gradientId})`} />
                    </svg>
                );
            })}
        </div>
    );
};

export default StarRating;
