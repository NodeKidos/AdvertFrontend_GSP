import React, { useEffect, useState } from 'react';
import { fetchPublicOffers } from '../utils/api';
import OfferCategoryList from '../components/OfferCategoryList';
import CategorySection from '../components/CategorySection';
import useMediaQuery from '../utils/useMediaQuery';

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    fetchPublicOffers()
      .then((data) => setOffers(data))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(offers.map((o) => o.category))];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#fef400]">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#482F11]" />
      </div>
    );
  }

  if (offers.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-[#fef400] px-4 text-center">
        <img src="/images/no-offers.png" loading="lazy"  alt="No Offers" className="max-w-sm mb-4" />
        <h2 className="text-3xl text-[#482F11] font-bold">No offers available at the moment</h2>
      </div>
    );
  }

  if (isMobile) {
    return (
      <div className="pb-20 pt-10 bg-[#fef400]">
        <h1 className='text-[#482F11] p-[18px] text-[40px] text-left font-caprasimo'> Featured Offers</h1>
        <OfferCategoryList categories={categories} />
      </div>
    );
  }

  return (
    <div className="pb-20 pt-10 bg-[#fef400]">
      <h1 className='text-[#482F11] sm:text-[40px] md:text-[96px] font-caprasimo'> Featured Offers</h1>
      {categories.map((cat) => (
        <CategorySection
          key={cat}
          category={cat}
          offers={offers.filter((o) => o.category === cat)}
        />
      ))}
    </div>
  );
}
