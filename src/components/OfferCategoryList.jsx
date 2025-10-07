import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function OfferCategoryList({ categories }) {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-4 p-4">
            {categories.map((cat, i) => (
                <button
                    key={i}
                    className="w-full bg-amber-300 border-2 border-black! font-capriola text-[32px] text-black font-bold 
                    rounded-tl-[12px] rounded-tr-[25px] rounded-bl-[25px] rounded-br-[12px] py-3 shadow hover:bg-yellow-400"
                    onClick={() => navigate(`/offers/${encodeURIComponent(cat)}`)}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}