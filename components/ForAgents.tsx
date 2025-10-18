import React from 'react';
import { AGENT_BENEFITS } from '../constants';
import type { AgentBenefit } from '../types';
import HowItWorksAgents from './HowItWorksAgents';

const BenefitCard: React.FC<{ benefit: AgentBenefit }> = ({ benefit }) => (
    <div className="flex items-start gap-4">
        <div className="flex items-center justify-center bg-secondary/10 rounded-full size-12 flex-shrink-0">
            <span className="material-symbols-outlined text-secondary text-3xl">{benefit.icon}</span>
        </div>
        <div>
            <h3 className="text-text-main dark:text-white text-lg font-bold">{benefit.title}</h3>
            <p className="text-text-secondary dark:text-gray-400 text-sm">{benefit.description}</p>
        </div>
    </div>
);


const ForAgents: React.FC = () => {
    return (
        <div className="py-16 bg-white dark:bg-background-dark">
            <div className="max-w-6xl mx-auto px-4 md:px-10 flex flex-col gap-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-6 text-center lg:text-left">
                        <h2 className="text-text-main dark:text-white text-3xl md:text-4xl font-bold tracking-tight">
                            Cresça o Seu Negócio de Viagens Conosco
                        </h2>
                        <p className="text-text-secondary dark:text-gray-300 text-lg">
                            Acesse um fluxo constante de clientes qualificados e utilize nossa tecnologia de IA para criar propostas incríveis em minutos.
                        </p>
                        <div className="mt-4 flex justify-center lg:justify-start">
                            <a href="#agent-registration" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-[54px] px-6 bg-secondary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-secondary/90 transition-colors">
                                <span className="truncate">Cadastre-se como Agente</span>
                            </a>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {AGENT_BENEFITS.map(benefit => (
                            <BenefitCard key={benefit.title} benefit={benefit} />
                        ))}
                    </div>
                </div>
                <HowItWorksAgents />
            </div>
        </div>
    );
};

export default ForAgents;
