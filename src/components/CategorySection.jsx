import React from 'react';
import OfferCard from './OfferCard';

export default function CategorySection({ category, offers }) {
  return (
    <div className="py-10 px-6">
      <h2 className="text-[32px] font-capriola font-bold mb-4 text-[#482F11] text-left">{category} Offers</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </div>
  );
}
