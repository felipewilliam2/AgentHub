import React from 'react';
import Header from '../components/Header';
import ForAgents from '../components/ForAgents';
import SubscriptionTiers from '../components/SubscriptionTiers';
import AgentRegistrationForm from '../components/AgentRegistrationForm';
import Footer from '../components/Footer';

const AgentPage: React.FC = () => {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
            <div className="layout-container flex h-full grow flex-col">
                <div className="flex flex-1 justify-center">
                    <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                        <Header />
                        <main>
                            <ForAgents />
                            <SubscriptionTiers />
                            <div id="agent-registration" className="py-16 px-4 md:px-10">
                                <AgentRegistrationForm />
                            </div>
                        </main>
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentPage;
