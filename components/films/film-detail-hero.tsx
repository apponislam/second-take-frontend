import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Film } from "@/data/flims";

export const FilmDetailHero = ({ film }: { film: Film }) => {
    const heroImage = film.slug === "the-quiet-harbor" ? "/Figure.png" : film.image;

    return (
        <section aria-labelledby="film-detail-title" className="w-full pt-8 pb-8 sm:pt-10 sm:pb-10">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-14">
                <Link href="/films" className="inline-flex items-center gap-2 rounded-sm border border-[#DED6C9] bg-[#FAF8F4] px-3.5 py-2 font-sans text-[12px] font-medium text-foreground transition-colors duration-300 ease-out hover:border-[#C9BEB0] hover:bg-[#EFEAE0]">
                    <ArrowLeft className="size-3.5" />
                    Back to films
                </Link>

                <div className="mt-7 grid grid-cols-1 lg:mt-8 lg:grid-cols-12 lg:gap-x-12">
                    <div className="flex flex-col items-start lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
                        <h1 id="film-detail-title" className="font-serif text-[38px] leading-[1.04] font-normal tracking-[-0.01em] text-foreground sm:text-[50px] lg:max-w-[10ch] lg:text-[58px] lg:leading-[1.02]">
                            {film.title}
                        </h1>

                        <p className="mt-3 font-sans text-[13px] text-[#6B645C] sm:mt-4 sm:text-[14px]">
                            {film.year} · {film.genre} · {film.duration}
                        </p>
                    </div>

                    <div className="my-5 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:my-0 lg:self-center">
                        <div className="relative aspect-624/391 w-full overflow-hidden rounded-xs bg-[#1C272E]">
                            <Image src={heroImage} alt={film.title} fill priority sizes="(max-width: 1023px) 100vw, 58vw" className="object-cover" />
                        </div>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
                        <p className="max-w-[38ch] font-sans text-[15px] leading-[1.6] text-[#5C554D] sm:text-[16px] lg:mt-4">{film.synopsis}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FilmDetailHero;
