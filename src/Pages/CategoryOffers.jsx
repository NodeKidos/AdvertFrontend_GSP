import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPublicOffers } from '../utils/api';
import OfferCard from '../components/OfferCard';

export default function CategoryOffers() {
    const rawCategory = useParams().category;
    const category = decodeURIComponent(rawCategory);

    const [offers, setOffers] = useState([]);

    useEffect(() => {
        fetchPublicOffers().then((data) => {
            setOffers(data.filter((o) => o.category === category));
        });
    }, [category]);


    return (
        <div className="px-6 py-10 bg-[#F2C744]">
            <h1 className="text-[32px] font-capriola font-bold text-left text-[#482F11] mb-4">{category} Offers</h1>
            <div className="grid grid-cols-2 gap-4">
                {offers.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} />
                ))}
            </div>
        </div>
    );
}