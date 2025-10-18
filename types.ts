export interface HowItWorksStep {
    icon: string;
    title: string;
    description: string;
}

export interface Destination {
    name: string;
    image: string;
    alt: string;
}

export interface Testimonial {
    name: string;
    image: string;
    alt: string;
    quote: string;
}

export interface FooterLinkCategory {
    title: string;
    links: {
        name: string;
        href: string;
    }[];
}

export interface AgentBenefit {
    icon: string;
    title: string;
    description: string;
}

export interface SubscriptionPlan {
    name: string;
    price: string;
    priceDetails: string;
    features: string[];
    isPopular?: boolean;
    ctaText: string;
}