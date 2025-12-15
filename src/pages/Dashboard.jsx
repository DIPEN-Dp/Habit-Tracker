import React from 'react';
import Header from '../components/Header';
import Inspiration from '../components/Inspiration';
import SummaryCard from '../components/SummaryCard';

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <Header />
            <Inspiration />
            <SummaryCard />
        </div>
    );
};

export default Dashboard;
