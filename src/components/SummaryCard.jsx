import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import clsx from 'clsx';

const SummaryCard = () => {
    const { habits, getHabitStats } = useHabits();

    if (habits.length === 0) return null;

    const totalHabits = habits.length;
    const completedToday = habits.filter(h => getHabitStats(h).isCompletedToday).length;
    const progress = Math.round((completedToday / totalHabits) * 100);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 mb-8 shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                        Daily Progress
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        You've completed <span className="font-semibold text-primary-600 dark:text-primary-400">{completedToday}</span> of <span className="font-semibold text-slate-700 dark:text-slate-300">{totalHabits}</span> habits today.
                    </p>
                </div>
                <div className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                    {progress}%
                </div>
            </div>

            <div className="relative h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all duration-1000 ease-out rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};

export default SummaryCard;
