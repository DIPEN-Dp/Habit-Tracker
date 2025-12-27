import React from 'react';
import Inspiration from '../components/Inspiration';
import SummaryCard from '../components/SummaryCard';
import AddHabitForm from '../components/AddHabitForm';
import DraggableHabitList from '../components/DraggableHabitList';

const Dashboard = () => {
    return (
        <div className="space-y-8">
            {/* Top Section: Inspiration & Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Inspiration />
                <SummaryCard />
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white">my habits</h2>
                        <p className="text-slate-400 font-medium text-sm">Let's crush today's goals!</p>
                    </div>
                </div>

                <AddHabitForm />
                <div className="mt-8">
                    <DraggableHabitList />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
