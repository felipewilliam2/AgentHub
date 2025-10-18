import React from 'react';
import { SUBSCRIPTION_PLANS } from '../constants';
import type { SubscriptionPlan } from '../types';

const PlanCard: React.FC<{ plan: SubscriptionPlan }> = ({ plan }) => (
    <div className={`flex flex-col p-8 rounded-xl border ${plan.isPopular ? 'border-secondary' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-background-dark relative h-full`}>
        {plan.isPopular && (
            <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                MAIS POPULAR
            </div>
        )}
        <h3 className="text-xl font-bold text-text-main dark:text-white text-center">{plan.name}</h3>
        <div className="flex items-baseline justify-center my-6">
            <span className="text-4xl font-extrabold text-text-main dark:text-white">{plan.price}</span>
            <span className="text-text-secondary dark:text-gray-400 ml-1">{plan.priceDetails}</span>
        </div>
        <ul className="space-y-4 text-text-secondary dark:text-gray-400 mb-8 flex-grow">
            {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-green-500 !text-xl">check_circle</span>
                    <span className="text-sm">{feature}</span>
                </li>
            ))}
        </ul>
        <a href="#agent-registration" className={`w-full mt-auto flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-[50px] px-6 text-base font-bold leading-normal tracking-[0.015em] transition-colors ${plan.isPopular ? 'bg-secondary text-white hover:bg-secondary/90' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}>
            <span className="truncate">{plan.ctaText}</span>
        </a>
    </div>
);

const SubscriptionTiers: React.FC = () => {
    return (
        <div className="py-16 px-4 md:px-10 bg-background-light dark:bg-gray-900">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center text-text-main dark:text-white mb-4">
                    Planos Feitos para Você Crescer
                </h2>
                <p className="text-center text-text-secondary dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                    Escolha o plano ideal para o seu momento e comece a transformar leads em viagens inesquecíveis.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    {SUBSCRIPTION_PLANS.map((plan) => (
                        <PlanCard key={plan.name} plan={plan} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SubscriptionTiers;
