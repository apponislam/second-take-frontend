import Image from "next/image";
import Link from "next/link";
import { MoreVertical } from "lucide-react";
import { StarRating } from "@/components/star-rating";
import type { Film } from "@/data/flims";

const TOP_NOTCH = "[clip-path:polygon(0_0,100%_0,100%_calc(100%-7px),calc(100%-7px)_100%,7px_100%,0_calc(100%-7px))]";
const BOTTOM_NOTCH = "[clip-path:polygon(7px_0,calc(100%-7px)_0,100%_7px,100%_100%,0_100%,0_7px)]";

export const FilmCard = ({ film }: { film: Film }) => {
    return (
        <article>
            <Link href={`/films/${film.slug}`} className="group flex cursor-pointer flex-col">
                <div className={`bg-[#DED6C9] p-px transition-colors duration-200 group-hover:bg-[#A63D2F] ${TOP_NOTCH}`}>
                    <div className={`flex flex-col bg-[#FAF8F4] p-4 text-foreground transition-colors duration-200 group-hover:bg-[#A63D2F] group-hover:text-white ${TOP_NOTCH}`}>
                        <div className="flex items-start justify-between gap-3">
                            <h3 className="font-serif text-[22px] leading-tight font-normal">{film.title}</h3>

                            <div className="shrink-0 pt-1">{film.rating !== null ? <StarRating rating={film.rating} className="group-hover:[--star-empty:rgba(255,255,255,0.35)] group-hover:[--star-fill:#FFFFFF]" /> : <span className="font-sans text-[12px] text-[#6B645C] transition-colors duration-200 group-hover:text-white/85">Unrated</span>}</div>
                        </div>

                        <div className="mt-3.5 border border-[#C9BEB0] bg-[#EFEAE0] p-2 transition-colors duration-200 group-hover:border-white/30 group-hover:bg-transparent">
                            <div className="relative aspect-16/10 w-full overflow-hidden">
                                <Image src={film.image} alt={film.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`mt-1 bg-[#DED6C9] p-px transition-colors duration-200 group-hover:bg-[#A63D2F] ${BOTTOM_NOTCH}`}>
                    <div className={`flex items-center justify-between gap-3 bg-[#FAF8F4] px-4 py-3 text-foreground transition-colors duration-200 group-hover:bg-[#A63D2F] group-hover:text-white ${BOTTOM_NOTCH}`}>
                        <div className="flex flex-col gap-0.5">
                            <p className="font-sans text-[12px] text-[#6B645C] transition-colors duration-200 group-hover:text-white/85">
                                {film.year} · {film.genre} · {film.duration}
                            </p>
                            <span className="w-fit font-sans text-[12px] font-medium text-foreground underline-offset-2 transition-colors duration-200 group-hover:text-white group-hover:underline">{film.ctaLabel}</span>
                        </div>

                        <span aria-hidden="true" className="rounded p-1 text-[#8C8378] transition-colors duration-200 group-hover:text-white/85">
                            <MoreVertical className="size-4" />
                        </span>
                    </div>
                </div>
            </Link>
        </article>
    );
};

export default FilmCard;
