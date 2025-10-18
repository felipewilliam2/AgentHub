import React from 'react';
import HomePage from './pages/HomePage';
import AgentPage from './pages/AgentPage';

const App: React.FC = () => {
    const path = window.location.pathname;

    if (path === '/agents') {
        return <AgentPage />;
    }

    return <HomePage />;
};

export default App;
