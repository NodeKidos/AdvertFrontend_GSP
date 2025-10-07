type Props = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export default function Pagination({ currentPage, totalPages, onPageChange }: Props) {
    return (
        <div className="flex justify-center mt-4">
            <div className="flex w-fit border border-black p-2 rounded-[15px] gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                        key={i}
                        className={`w-8 h-8 rounded-full cursor-pointer ${i + 1 === currentPage ? "bg-black text-white" : "bg-white text-black border"}`}
                        onClick={() => onPageChange(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))
                }
            </div>
        </div >
    );
}