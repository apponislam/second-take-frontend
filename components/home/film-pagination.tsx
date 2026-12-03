import { ArrowLeft, ArrowRight } from "lucide-react";

export const FilmPagination = ({ currentPage, totalPages, startItem, endItem, totalItems, onPageChange }: { currentPage: number; totalPages: number; startItem: number; endItem: number; totalItems: number; onPageChange: (page: number) => void }) => {
    return (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#DED6C9] pt-6 sm:flex-row sm:items-center">
            <p className="font-sans text-[13px] text-[#6B645C]">
                Showing {startItem}–{endItem} of {totalItems} films
            </p>

            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-1.5">
                <button
                    type="button"
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                    className="inline-flex size-9 items-center justify-center gap-1.5 rounded-sm border border-[#DED6C9] bg-[#EDE8DE] font-sans text-[12px] font-medium text-[#5C554D] transition-colors hover:bg-[#E4DDD0] disabled:pointer-events-none disabled:opacity-45 sm:h-8 sm:w-auto sm:px-3"
                >
                    <ArrowLeft className="size-3.5" />
                    <span className="hidden sm:inline">Previous</span>
                </button>

                <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, idx) => {
                        const pageNum = idx + 1;
                        return (
                            <button key={pageNum} type="button" onClick={() => onPageChange(pageNum)} className={`flex size-9 items-center justify-center rounded-sm border font-sans text-[12px] font-medium transition-colors sm:size-8 ${currentPage === pageNum ? "border-[#A63D2F] bg-[#A63D2F] text-white" : "border-[#DED6C9] bg-[#FAF8F4] text-foreground hover:border-[#C9BEB0]"}`}>
                                {pageNum}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    aria-label="Next page"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                    className="inline-flex size-9 items-center justify-center gap-1.5 rounded-sm border border-[#DED6C9] bg-[#FAF8F4] font-sans text-[12px] font-medium text-foreground transition-colors hover:border-[#C9BEB0] disabled:pointer-events-none disabled:opacity-45 sm:h-8 sm:w-auto sm:px-3"
                >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="size-3.5" />
                </button>
            </div>
        </div>
    );
};

export default FilmPagination;
