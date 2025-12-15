import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { format, subDays, startOfDay } from 'date-fns';

const Insights = () => {
    const { habits } = useHabits();

    if (!habits.length) return null;

    // --- Statistics Calculations ---
    const today = startOfDay(new Date());
    const last7Days = Array.from({ length: 7 }, (_, i) => subDays(today, 6 - i));

    // Daily Completion Data (Last 7 Days)
    const dailyData = last7Days.map(date => {
        const dateStr = format(date, 'yyyy-MM-dd');
        const completedCount = habits.filter(h => h.completedDates.includes(dateStr)).length;
        const totalHabits = habits.length; // Assuming total habits is constant for simplicity in this view, or user wants to see relative to current load.
        // If we want historical accuracy we'd need creation dates, but simple version:
        // completion rate based on CURRENT total habits.
        const percentage = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;
        return { date, dateStr, completedCount, percentage };
    });

    // Overall Completion Rate (Last 30 Days) - Approximated
    const totalCompletionsAllTime = habits.reduce((acc, h) => acc + h.completedDates.length, 0);

    // Average Streak
    const streaks = habits.map(h => {
        // Simple streak calc for average (can reuse getHabitStats logic if exposed, or re-implement simply here)
        // Let's rely on a simplified calc or just skip complex streak math here to avoid duplication logic spread.
        // Actually, let's just show "Total Completions" as a big stat.
        return 0;
    });

    return (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-xl mb-8 border border-white/20">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Insights & Progress</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Visual Feedback: Last 7 Days Chart */}
                <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-2xl">
                    <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">Last 7 Days</h3>
                    <div className="flex items-end justify-between h-32 gap-2">
                        {dailyData.map((day) => (
                            <div key={day.dateStr} className="flex flex-col items-center flex-1 group">
                                <div className="relative w-full flex-1 flex items-end justify-center">
                                    <div
                                        className="w-full max-w-[24px] bg-violet-200 dark:bg-violet-900/30 rounded-t-lg transition-all duration-500 relative overflow-hidden"
                                        style={{ height: '100%' }}
                                    >
                                        <div
                                            className="absolute bottom-0 left-0 right-0 bg-violet-500 dark:bg-violet-500 rounded-t-lg transition-all duration-700 ease-out group-hover:bg-violet-600"
                                            style={{ height: `${day.percentage}%` }}
                                        />
                                    </div>
                                    {/* Tooltip */}
                                    <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs py-1 px-2 rounded shadow-lg whitespace-nowrap z-10">
                                        {day.percentage}% ({day.completedCount}/{habits.length})
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 dark:text-gray-500 mt-2 font-medium">
                                    {format(day.date, 'EEE')}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progress Summary */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl flex flex-col justify-center items-center text-center">
                        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400 block mb-1">
                            {totalCompletionsAllTime}
                        </span>
                        <span className="text-sm font-medium text-blue-600/70 dark:text-blue-400/70">
                            Total Completions
                        </span>
                    </div>

                    <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl flex flex-col justify-center items-center text-center">
                        <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                            {habits.length}
                        </span>
                        <span className="text-sm font-medium text-emerald-600/70 dark:text-emerald-400/70">
                            Active Habits
                        </span>
                    </div>

                    <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl flex flex-col justify-center items-center text-center col-span-2">
                        <span className="text-lg font-bold text-amber-600 dark:text-amber-400 block mb-1">
                            Keep it up!
                        </span>
                        <span className="text-sm font-medium text-amber-600/70 dark:text-amber-400/70">
                            Consistency is key.
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Insights;
