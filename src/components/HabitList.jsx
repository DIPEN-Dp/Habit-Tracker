import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import HabitItem from './HabitItem';
import { ClipboardList } from 'lucide-react';

const HabitList = () => {
    const { habits } = useHabits();

    if (habits.length === 0) {
        return (
            <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 dark:bg-white/5 border-2 border-dashed border-slate-200 dark:border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-slate-300 dark:hover:border-white/20">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-white/5 mb-4 text-slate-400">
                    <ClipboardList className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-slate-600 dark:text-slate-300 mb-1">
                    No habits yet
                </h3>
                <p className="text-slate-400 text-sm">
                    Add your first habit above to get started!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {habits.map(habit => (
                <HabitItem key={habit.id} habit={habit} />
            ))}
        </div>
    );
};

export default HabitList;
