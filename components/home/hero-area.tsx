import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { StarRating } from "@/components/star-rating";
import { buttonVariants } from "@/components/ui/button";

export const HeroArea = () => {
    return (
        <section aria-labelledby="hero-title" className="w-full">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 border-b border-[#DED6C9] py-8 sm:py-12 lg:grid-cols-12 lg:gap-x-12 lg:py-16">
                    <div className="flex flex-col items-start lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
                        <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#A63D2F] uppercase">Editor&apos;s Pick</p>

                        <h1 id="hero-title" className="mt-2.5 font-serif text-[38px] leading-[1.04] font-normal tracking-[-0.01em] text-foreground sm:mt-3 sm:text-[52px] lg:max-w-[10ch] lg:text-[64px] lg:leading-[1.02]">
                            The Quiet Harbor
                        </h1>

                        <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[13px] text-[#6B645C] sm:mt-5 sm:text-[14px]">
                            <span>2026 · Drama · 104 min</span>
                            <span aria-hidden="true" className="h-3.5 w-px bg-[#C9BEB0]" />
                            <StarRating rating={4.5} />
                        </div>
                    </div>

                    <div className="my-6 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:my-0 lg:self-center">
                        <div className="group relative aspect-624/391 w-full overflow-hidden rounded-xs bg-[#1C272E]">
                            <Image src="/Figure.png" alt="Still from The Quiet Harbor featuring a lighthouse keeper looking across a misty bay toward a lit lighthouse" fill priority sizes="(max-width: 1023px) 100vw, 58vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:transform-none" />
                        </div>
                    </div>

                    <div className="flex flex-col items-start lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
                        <p className="max-w-[38ch] font-sans text-[15px] leading-[1.6] text-[#5C554D] sm:text-[16px] lg:mt-4">Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.</p>

                        <Link href="/films/the-quiet-harbor" className={cn(buttonVariants({ variant: "default" }), "mt-6 h-auto w-full justify-center rounded-[6px] bg-[#A63D2F] px-6 py-3.5 font-sans text-[14px] font-medium text-white shadow-none transition-colors duration-200 hover:bg-[#8E3226] lg:mt-7 lg:w-auto lg:py-3 lg:text-[13px]")}>
                            Read reviews
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroArea;
