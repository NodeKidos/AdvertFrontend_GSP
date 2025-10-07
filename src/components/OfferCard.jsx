import React from 'react';

export default function OfferCard({ offer }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden min-w-[150px] max-w-xs">
      <div className="relative">
        <img loading="lazy" src={offer.image_url} alt={offer.offer} className="w-full h-40 object-cover" />
        {offer.percentage > 0 && (
          <div className="absolute top-2 right-2 bg-pink-600 text-white text-[14px] font-extrabold px-2 py-1 rounded-full shadow">
            {offer.percentage}% OFF
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-bold text-md truncate">{offer.offer}</h3>
        <p className="text-sm text-gray-600 line-clamp-3">{offer.description}</p>
      </div>
    </div>
  );
}