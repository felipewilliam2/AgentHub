
import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../constants';
import type { HowItWorksStep } from '../types';

const HowItWorksCard: React.FC<{ step: HowItWorksStep }> = ({ step }) => (
    <div className="flex flex-col items-center text-center gap-4 rounded-lg border border-[#dcdfe5] bg-white dark:bg-background-dark dark:border-gray-700 p-6">
        <div className="flex items-center justify-center bg-primary/10 rounded-full size-16">
            <span className="material-symbols-outlined text-primary text-4xl">{step.icon}</span>
        </div>
        <div className="flex flex-col gap-1">
            <h3 className="text-text-main dark:text-white text-xl font-bold leading-tight">{step.title}</h3>
            <p className="text-text-secondary dark:text-gray-400 text-sm font-normal leading-normal">{step.description}</p>
        </div>
    </div>
);

const HowItWorks: React.FC = () => {
    return (
        <div id="how-it-works" className="flex flex-col gap-10 px-4 py-10 md:px-10 @container">
            <h2 className="text-text-main dark:text-white tracking-light text-[32px] font-bold leading-tight md:text-4xl md:font-black md:leading-tight md:tracking-[-0.033em] max-w-[720px] text-center mx-auto">
                Como Funciona
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {HOW_IT_WORKS_STEPS.map((step) => (
                    <HowItWorksCard key={step.title} step={step} />
                ))}
            </div>
        </div>
    );
};

export default HowItWorks;