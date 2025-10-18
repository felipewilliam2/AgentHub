
import React from 'react';
import { DESTINATIONS } from '../constants';
import type { Destination } from '../types';

const DestinationCard: React.FC<{ destination: Destination }> = ({ destination }) => (
    <div className="flex-shrink-0 w-[300px] h-[200px] relative rounded-lg overflow-hidden group">
        <img
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            alt={destination.alt}
            src={destination.image}
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">{destination.name}</h3>
    </div>
);

const FeaturedDestinations: React.FC = () => {
    return (
        <div className="py-10">
            <h2 className="text-text-main dark:text-white text-[28px] font-bold leading-tight tracking-[-0.015em] px-4 md:px-10 pb-2 text-center">
                Destinos em Destaque
            </h2>
            <p className="text-text-secondary dark:text-gray-400 text-base font-normal leading-normal pb-6 pt-1 px-4 md:px-10 text-center">
                Solicitações populares este mês
            </p>
            <div className="relative">
                <div className="flex gap-6 overflow-x-auto pb-4 px-4 md:px-10" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {DESTINATIONS.map((destination) => (
                        <DestinationCard key={destination.name} destination={destination} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturedDestinations;
