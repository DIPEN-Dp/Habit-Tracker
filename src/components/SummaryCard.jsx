import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import clsx from 'clsx';

const SummaryCard = () => {
    const { habits, getHabitStats } = useHabits();

    const totalHabits = habits.length;
    const completedToday = habits.filter(h => getHabitStats(h).isCompletedToday).length;
    const progress = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

    return (
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-8 shadow-sm border border-slate-100 dark:border-white/5 backdrop-blur-md transition-all duration-300 hover:shadow-lg dark:hover:bg-white/10">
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

            <div className="relative h-5 bg-slate-100 dark:bg-slate-700/50 rounded-lg p-0.5 border border-slate-200/50 dark:border-white/5 shadow-inner">
                {/* Battery Cap */}
                <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-1.5 h-2.5 bg-slate-200 dark:bg-slate-700 rounded-r-sm" />

                <div
                    className="h-full bg-gradient-to-r from-primary-600 via-primary-400 to-primary-600 transition-all duration-1000 ease-out rounded-[4px] animate-liquid battery-glow relative overflow-hidden"
                    style={{ width: `${progress}%` }}
                >
                    {/* Glossy Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50" />
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;
