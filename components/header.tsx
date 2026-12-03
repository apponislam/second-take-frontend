"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setIsScrolled((prev) => {
                if (y > 40) return true;
                if (y < 10) return false;
                return prev;
            });
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 w-full border-b border-[#C9BEB0] transition-[background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none ${isScrolled ? "bg-background/85 shadow-[0_6px_24px_-16px_rgba(0,0,0,0.18)] backdrop-blur-md" : "bg-background"}`}>
            <div className={`mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 ease-out sm:px-14 motion-reduce:transition-none ${isScrolled ? "h-14 sm:h-14.5" : "h-16 sm:h-18.5"}`}>
                <Link href="/" className={`origin-left font-serif text-[26px] leading-none font-normal tracking-[-0.01em] whitespace-nowrap transition-[transform,opacity] duration-300 ease-out hover:opacity-80 motion-reduce:transition-none motion-reduce:transform-none ${isScrolled ? "scale-[0.94]" : "scale-100"}`}>
                    Second Take
                </Link>

                <nav aria-label="Primary navigation" className="flex items-center">
                    <Link
                        href="/films"
                        className="relative py-1 font-sans text-[14px] leading-none font-medium whitespace-nowrap transition-opacity duration-200 hover:opacity-75 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out hover:after:origin-left hover:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none"
                    >
                        Films
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
