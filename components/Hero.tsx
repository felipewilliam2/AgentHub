import React from 'react';

const Hero: React.FC = () => {
    return (
        <div className="@container">
            <div className="p-4 md:p-8">
                <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center text-center px-4 pb-10" data-alt="Happy travelers in an exotic location" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEoLn1V254ZgEp-AF0VOPHj1Xd-47wBoE5REBgY99crxCiR0fhQOE3kzQRVN0n2INTyABnr2VqTTIh0sN72py-82pFwQFDMLhukSYhknnx7hgg-pkKpklm7gue-Z0mDr31xCXg9iMBbQPXVE3aV0-oQXCOqTGH1Wrrxwb4eg9Q-kEhO1b9aLFRUoE2fHWg5KGPIxVtJIJr4T4HLzmdu4gv1W_6FWq5Vz-iAt92hdZ-VvEr2iZEH5jc6dZKgzedxYfhK94kRuKPKYs")` }}>
                    <div className="flex flex-col gap-4 max-w-2xl">
                        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl">
                            Sua Viagem Perfeita, Criada por Especialistas
                        </h1>
                        <h2 className="text-white text-base font-normal leading-normal md:text-lg">
                            Conecte-se com agentes de viagens verificados. Receba propostas personalizadas com tecnologia de IA.
                        </h2>
                    </div>
                    <div className="flex-wrap gap-4 flex mt-4">
                        <a href="/#how-it-works" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-[54px] px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                            <span className="truncate">Encontre Seu Agente de Viagens</span>
                        </a>
                        <a href="/agents" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-[54px] px-6 bg-secondary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-secondary/90 transition-colors">
                            <span className="truncate">Sou um Agente</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;