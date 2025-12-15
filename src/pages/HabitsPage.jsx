import React from 'react';
import AddHabitForm from '../components/AddHabitForm';
import HabitList from '../components/HabitList';

const HabitsPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">My Habits</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Manage and track your daily routines.</p>
            <AddHabitForm />
            <HabitList />
        </div>
    );
};

export default HabitsPage;
