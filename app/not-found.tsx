import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "404 · Page Not Found",
    description: "The page or film you're looking for isn't in the Second Take archive.",
    robots: {
        index: false,
        follow: false,
    },
};

const NotFound = () => {
    return (
        <section data-not-found className="flex min-h-dvh flex-1 items-center justify-center px-4 py-12 sm:px-14">
            <div className="mx-auto flex w-full max-w-xl flex-col items-center border border-[#DED6C9] bg-[#FAF8F4] px-6 py-12 text-center sm:px-10 sm:py-16">
                <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#A63D2F] uppercase">404 · Page Not Found</p>

                <h1 className="mt-3 font-serif text-[40px] leading-[1.06] font-normal tracking-[-0.01em] text-foreground sm:text-[52px]">This scene is missing</h1>

                <p className="mt-4 max-w-[38ch] font-sans text-[15px] leading-[1.6] text-[#5C554D] sm:text-[16px]">The page or film you&apos;re looking for isn&apos;t in the Second Take archive.</p>

                <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                    <Link href="/" className={cn(buttonVariants({ variant: "default" }), "h-auto w-full justify-center rounded-sm bg-[#A63D2F] px-6 py-3 font-sans text-[13px] font-medium text-white shadow-none transition-colors duration-200 hover:bg-[#8E3226] sm:w-auto")}>
                        Back to home
                    </Link>

                    <Link href="/films" className="inline-flex h-auto w-full items-center justify-center rounded-sm border border-[#DED6C9] bg-[#FAF8F4] px-6 py-3 font-sans text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-[#C9BEB0] hover:bg-[#EFEAE0] sm:w-auto">
                        Browse films
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NotFound;
