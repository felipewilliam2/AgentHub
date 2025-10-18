import type { HowItWorksStep, Destination, Testimonial, FooterLinkCategory, AgentBenefit, SubscriptionPlan } from './types';

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
    {
        icon: 'edit_document',
        title: 'Descreva Sua Viagem',
        description: 'Nos conte sobre seus planos de viagem, preferências e orçamento para que possamos encontrar o especialista perfeito para você.',
    },
    {
        icon: 'compare_arrows',
        title: 'Compare Propostas',
        description: 'Receba e compare itinerários personalizados de vários agentes de viagens verificados, tudo em um só lugar.',
    },
    {
        icon: 'flight_takeoff',
        title: 'Viaje com Facilidade',
        description: 'Escolha sua proposta favorita, finalize os detalhes com seu agente e prepare-se para uma viagem inesquecível.',
    }
];

export const HOW_IT_WORKS_AGENTS_STEPS: HowItWorksStep[] = [
    {
        icon: 'how_to_reg',
        title: 'Cadastre-se e Seja Verificado',
        description: 'Crie seu perfil, adicione suas especialidades e certificações. Nossa equipe fará uma verificação rápida para garantir a qualidade da plataforma.',
    },
    {
        icon: 'model_training',
        title: 'Receba Leads e Envie Propostas',
        description: 'Navegue por solicitações de viagem que correspondem ao seu perfil. Use nossa IA para criar e enviar propostas detalhadas em minutos.',
    },
    {
        icon: 'payments',
        title: 'Feche Negócios e Receba',
        description: 'Conecte-se com o cliente, realize a consultoria e receba seu pagamento de forma segura e garantida pela plataforma.',
    }
];

export const DESTINATIONS: Destination[] = [
    {
        name: 'Paris',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0c9yoYDrvQQUjXY-UbTyIQoOtT8wMN1eShJoohD9KkYB20OqdjbsTvggNhOsXpObkPNmbM0ZvnHLkPqGXFondCqNURXoDlkBcRef6xmZ1KLCByFvG0n8b1ZhcspKJOTg8E5O1czgsrITd9THG3aIzWmXY8uVOzd7bx5ULEZGnywpXzw8Up1CATRRHqjPHq_rnrJFWKsOJxiM0Mx7jQIAQoOzqwVLyFw2MzNdex48P9LoSKMDqpFvjpiQ18b0uIbT6Zn5bTyp5cSQ',
        alt: 'Eiffel Tower in Paris',
    },
    {
        name: 'Tóquio',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDchGuE4CezGh2PQ1hT2L6p4w9J9iilB7r4wZLK0shx637MbPs_wT82iKttpVf5ocG3b1Gc_xyUJc8gAOvcim233Xffu95t-sPt0qTyQRJ5LIOSLGBucy5nPsw9ShWVNeaz-OPvqekR9IoLsx-kJqwrLfFQ-w7CoXUuez_15EM6JCMwTE16FVF2Ihu1upz1h7D10qG1ROaIO1bJs3--dq0qvmqXjZS3ybIRdPqPbLkkWHNJya7__q1PdomVVcIUpLjON3N8MOLbkeY',
        alt: 'Shibuya Crossing in Tokyo',
    },
    {
        name: 'Nova York',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTNapDRlkJTGhVvZAp-b0xF3aL6eEZ3OhtwCedbOimuuoWtcsww93abOloSAdF_BZKIXAohvP6KV_tvjgd_ShR93TXodmGG0S6_zJ2Tngp5DeFgTlFlX70Gx_AEa8z7hIDawFAyU3EYvam6N6ANPDi7hDWB6CUCJFUjeIiVCr5vXGl9h5LdJYbaEWYOf9YpTrJXz2Ol_sAb8ISF6gR0VtwBdonmoNLvU9M2Cu3tiKaOp9whzn8lMN_S6rhFzg1XRDr-TtlYSR9pfk',
        alt: 'Times Square in New York',
    },
    {
        name: 'Roma',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxrBpfrQWgYKCdeQxs1f1bUiqq5iPOQVH_SkBUlEkYbowxvDZrBY6VjOxVe7xWt3UQOuPMFWuAEYaAuDHOU4k4mhk6_yDLsdjOweCsOAe3kU8P7O7Mf3QGdePSggFFLt9YX2p3hILAHW2u1UV9mfYkXd_W4QMWxJc7e2W1aNN5r8JKIX3C2tGplaGXhih_eqQigFRoV9Lmf6NfkQnPIE6Y5WYFeSaZITEGz9bB9SHLr39AYwQqlcylvFUDY9waYERLw2D2MhIeBig',
        alt: 'Colosseum in Rome',
    },
];

export const DESTINATION_SPECIALTIES: string[] = [
    'América do Sul', 'Europa Ocidental', 'Sudeste Asiático', 'Caribe', 
    'Escandinávia', 'Oriente Médio', 'Austrália e Oceania', 'Leste Europeu', 
    'América do Norte', 'África', 'Cruzeiros', 'Viagens de Luxo', 
    'Aventura e Ecoturismo', 'Viagens em Família', 'Lua de Mel', 'Intercâmbio'
];

export const TESTIMONIALS: Testimonial[] = [
    {
        name: 'Maria S.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGUp2grtxyBeIDNN4xLLWtmTn7tRBO3wA1UMGWCv7Tfk-HZ9gmLaOHvfW6Zw1vv-Ufcujht9TCzxMiIc368uhHO-grMzX-fKEVxtd1EzW5kNI7YCF-eIi5uuHflmioMsgm4iyQ3h0EgGruq4ZnkaHKQkHa6eqWUr0_ytYkuMOLxwev0jdwb5O3Pde_29ICOpXjT6WwgxHVu4E7uM25EIqF3gOllcjxCiykFQIcrhTqPVK30kFTAcRRsHAGaWoCg_D77VczUxV0y4s',
        alt: 'Portrait of a happy customer',
        quote: '"AgentHub transformou o planejamento da minha lua de mel de estressante para uma alegria absoluta. Nosso agente foi incrível e cuidou de cada detalhe!"',
    },
    {
        name: 'João P.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4UavPA_UAv6CDnxZv1RcuqtTRjiPu9ub_-4puZuDhtLIxxyX9vuOEo4JrpxzR6xcD1fNQ8KtCgy3KlVf2IphsRzq5oZeAZLy_-7a-eMIDW9d5SOqNunWcgMz20p9ceHE4olaEcEDWMWfBagSdPyXtm61J-5vGikE1P_KpyUS5JYMbJMwXMNeniuIMxVcM9yfgm-uzbKX6l6GYZyE8zBO7vb7ZVKOUPRe6VZkdkXYxEnP3PHwO6AQG7vQRVAQcWSD5sdVLqEMI8ws',
        alt: 'Portrait of another happy customer',
        quote: '"A melhor experiência que já tive planejando uma viagem. A plataforma é super fácil de usar e as propostas que recebi foram muito além das minhas expectativas."',
    },
];

export const FOOTER_LINKS: FooterLinkCategory[] = [
    {
        title: 'Empresa',
        links: [
            { name: 'Sobre nós', href: '#' },
            { name: 'Contato', href: '#' },
            { name: 'Carreiras', href: '#' },
        ]
    },
    {
        title: 'Links Rápidos',
        links: [
            { name: 'Como Funciona', href: '/#how-it-works' },
            { name: 'Para Agentes', href: '/agents' },
            { name: 'Ajuda', href: '#' },
        ]
    },
    {
        title: 'Legal',
        links: [
            { name: 'Termos de Serviço', href: '#' },
            { name: 'Política de Privacidade', href: '#' },
        ]
    },
];

export const AGENT_BENEFITS: AgentBenefit[] = [
    {
        icon: 'groups',
        title: 'Leads Qualificados',
        description: 'Receba solicitações de viagens que correspondem perfeitamente à sua especialidade.',
    },
    {
        icon: 'auto_awesome',
        title: 'Ferramentas de IA',
        description: 'Crie itinerários detalhados e personalizados em uma fração do tempo.',
    },
    {
        icon: 'credit_card',
        title: 'Pagamentos Seguros',
        description: 'Garantimos o pagamento seguro e pontual por cada viagem que você planeja.',
    },
    {
        icon: 'badge',
        title: 'Perfil Profissional',
        description: 'Mostre suas certificações e avaliações para construir confiança e atrair mais clientes.',
    }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
    {
        name: 'Básico',
        price: 'R$49',
        priceDetails: '/mês',
        features: [
            '10 envios de propostas por mês',
            'Geração de propostas com IA padrão',
            'Visibilidade de perfil básica',
            'Suporte por e-mail',
        ],
        ctaText: 'Começar com Básico',
    },
    {
        name: 'Premium',
        price: 'R$99',
        priceDetails: '/mês',
        features: [
            'Envios de propostas ilimitados',
            'IA avançada com templates customizados',
            'Posicionamento prioritário do perfil',
            'Suporte por chat e e-mail',
            'Painel de análise de dados',
        ],
        isPopular: true,
        ctaText: 'Escolher Premium',
    }
];