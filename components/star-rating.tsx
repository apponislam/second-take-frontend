import { useId } from "react";
import { cn } from "cn";

const STAR_PATH =
  "M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z";

export const StarRating = ({
  rating,
  className,
  starClassName = "size-3.5",
}: {
  rating: number;
  className?: string;
  starClassName?: string;
}) => {
  const baseId = useId();
  const clampedRating = Math.max(0, Math.min(5, rating));

  return (
    <div
      className={cn(
        "flex items-center gap-1 transition-[--star-fill,--star-empty] duration-300 ease-out [--star-empty:#D8D0C5] [--star-fill:#A63D2F] motion-reduce:transition-none",
        className
      )}
      role="img"
      aria-label={`Rated ${clampedRating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fillAmount = Math.max(0, Math.min(1, clampedRating - index));
        const gradientId = `${baseId}-star-${index}`;

        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            className={cn("shrink-0", starClassName)}
            aria-hidden="true"
          >
            {fillAmount > 0 && fillAmount < 1 && (
              <defs>
                <linearGradient id={gradientId}>
                  <stop
                    offset={`${fillAmount * 100}%`}
                    stopColor="var(--star-fill)"
                  />
                  <stop
                    offset={`${fillAmount * 100}%`}
                    stopColor="var(--star-empty)"
                  />
                </linearGradient>
              </defs>
            )}
            <path
              d={STAR_PATH}
              className="transition-[fill] duration-300 ease-out motion-reduce:transition-none"
              fill={
                fillAmount >= 1
                  ? "var(--star-fill)"
                  : fillAmount <= 0
                    ? "var(--star-empty)"
                    : `url(#${gradientId})`
              }
            />
          </svg>
        );
      })}
    </div>
  );
};

export default StarRating;
