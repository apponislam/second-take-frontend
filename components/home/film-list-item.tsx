import Image from "next/image";
import Link from "next/link";
import { StarRating } from "@/components/star-rating";
import type { Film } from "@/data/flims";

export const FilmListItem = ({ film }: { film: Film }) => {
    return (
        <Link href={`/films/${film.slug}`} className="group flex cursor-pointer items-center justify-between gap-4 border-b border-[#DED6C9] py-4 transition-colors duration-300 ease-out hover:bg-[#EFEAE0]/60 motion-reduce:transition-none">
            <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                <div className="relative h-13 w-20 shrink-0 overflow-hidden bg-[#E7E0D4] sm:h-14 sm:w-24">
                    <Image src={film.image} alt={film.title} fill sizes="96px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                </div>

                <div className="min-w-0">
                    <h3 className="truncate font-serif text-[20px] leading-snug font-normal text-foreground transition-colors duration-300 ease-out group-hover:text-[#A63D2F] motion-reduce:transition-none sm:text-[23px]">{film.title}</h3>
                    <p className="mt-0.5 font-sans text-[12px] text-[#6B645C] sm:text-[13px]">
                        {film.year} · {film.genre}
                    </p>
                </div>
            </div>

            <div className="shrink-0">{film.rating !== null ? <StarRating rating={film.rating} /> : <span className="font-sans text-[13px] text-[#6B645C]">Unrated</span>}</div>
        </Link>
    );
};

export default FilmListItem;
