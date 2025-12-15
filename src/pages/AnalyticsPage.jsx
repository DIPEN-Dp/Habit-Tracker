import React from 'react';
import WeeklyOverview from '../components/WeeklyOverview';
import Insights from '../components/Insights';

const AnalyticsPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Analytics</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Visualize your progress and consistency.</p>
            <WeeklyOverview />
            <Insights />
        </div>
    );
};

export default AnalyticsPage;
