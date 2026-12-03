import { Loader2 } from "lucide-react";
import { cn } from "cn";

const SIZE_MAP = {
    sm: "size-4",
    md: "size-6",
    lg: "size-8",
};

export const LoadingSpinner = ({ label = "Loading...", size = "md", className }: { label?: string; size?: "sm" | "md" | "lg"; className?: string }) => {
    return (
        <div role="status" aria-live="polite" className={cn("flex flex-col items-center justify-center gap-3 py-12 text-[#6B645C]", className)}>
            <Loader2 className={cn("animate-spin text-[#A63D2F] motion-reduce:animate-none", SIZE_MAP[size])} aria-hidden="true" />
            {label && <p className="font-sans text-[13px]">{label}</p>}
        </div>
    );
};

export default LoadingSpinner;
