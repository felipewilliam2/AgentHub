
import React from 'react';
import { TESTIMONIALS } from '../constants';
import type { Testimonial } from '../types';

const StarRating: React.FC = () => (
    <div className="flex text-yellow-400 mb-2">
        {[...Array(5)].map((_, i) => (
            <span key={i} className="material-symbols-outlined !text-xl">star</span>
        ))}
    </div>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="flex flex-col items-center text-center p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-gray-800">
        <img
            className="w-20 h-20 rounded-full object-cover mb-4"
            alt={testimonial.alt}
            src={testimonial.image}
        />
        <StarRating />
        <p className="text-text-secondary dark:text-gray-300 italic">{testimonial.quote}</p>
        <p className="mt-4 font-bold text-text-main dark:text-white">{testimonial.name}</p>
    </div>
);

const Testimonials: React.FC = () => {
    return (
        <div className="py-16 bg-white dark:bg-background-dark">
            <div className="max-w-4xl mx-auto px-4 md:px-10">
                <h2 className="text-text-main dark:text-white text-[28px] font-bold leading-tight tracking-[-0.015em] text-center">
                    O que Nossos Viajantes Dizem
                </h2>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {TESTIMONIALS.map((testimonial) => (
                        <TestimonialCard key={testimonial.name} testimonial={testimonial} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
