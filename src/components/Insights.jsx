import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { format, subDays, startOfDay } from 'date-fns';

const Insights = () => {
    const { habits } = useHabits();

    // --- Statistics Calculations ---
    const today = startOfDay(new Date());
    const last7Days = Array.from({ length: 7 }, (_, i) => subDays(today, 6 - i));

    // Fake Data Generator if no real data
    const hasData = habits.length > 0;

    // Daily Completion Data (Refined for "Fake" look if needed, or real)
    const dailyData = last7Days.map((date, i) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        let percentage = 0;

        if (hasData) {
            const completedCount = habits.filter(h => h.completedDates.includes(dateStr)).length;
            const totalHabits = habits.length;
            percentage = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;
        } else {
            // "Fake Line" / Mock Data for visualization
            // Generates a nice curve: [30, 50, 40, 70, 50, 80, 60]
            const mockTrend = [30, 50, 45, 75, 55, 90, 65];
            percentage = mockTrend[i] || 50;
        }
        return { date, dateStr, percentage };
    });

    // Overall Completion Rate
    const totalCompletionsAllTime = habits.reduce((acc, h) => acc + h.completedDates.length, 0);

    // Overall Completion Rate (Last 30 Days) - Approximated

    // Average Streak
    const streaks = habits.map(h => {
        // Simple streak calc for average (can reuse getHabitStats logic if exposed, or re-implement simply here)
        // Let's rely on a simplified calc or just skip complex streak math here to avoid duplication logic spread.
        // Actually, let's just show "Total Completions" as a big stat.
        return 0;
    });

    return (
        <div className="bg-white/70 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 mb-8 border border-white/40 dark:border-white/5 relative overflow-hidden">
            {/* Playful background blob */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

            <h2 className="text-3xl font-black text-gray-800 dark:text-white mb-8 relative z-10">Insights & Progress</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Visual Feedback: Last 7 Days Chart */}
                <div className="bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 backdrop-blur-sm transition-all duration-300 hover:shadow-lg dark:hover:bg-white/10">
                    <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-6 uppercase tracking-wider flex items-center gap-2">
                        Last 7 Days
                    </h3>
                    <div className="flex items-end justify-between h-40 gap-3">
                        {dailyData.map((day) => (
                            <div key={day.dateStr} className="flex flex-col items-center flex-1 group">
                                <div className="relative w-full flex-1 flex items-end justify-center bg-slate-50 dark:bg-slate-800/50 rounded-xl overflow-hidden">
                                    <div
                                        className="w-full bg-gradient-to-t from-primary-600 to-primary-400 dark:from-primary-600 dark:to-primary-500 rounded-t-sm transition-all duration-700 ease-out group-hover:to-primary-300 relative"
                                        style={{ height: `${day.percentage}%` }}
                                    >
                                        {/* Glow effect */}
                                        <div className="absolute top-0 left-0 w-full h-1 bg-white/30" />
                                    </div>

                                    {/* Tooltip */}
                                    <div className="absolute top-0 -mt-8 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-gray-900 text-white text-[10px] font-bold py-1 px-2 rounded-lg shadow-lg whitespace-nowrap z-10 pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                                        {day.percentage}%
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 mt-3 uppercase tracking-wide">
                                    {format(day.date, 'EEE')}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progress Summary Cards */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-5 rounded-2xl flex flex-col justify-center items-center text-center shadow-lg shadow-blue-500/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl transition-all group-hover:bg-white/20" />

                        <span className="text-4xl font-bold block mb-1 relative z-10">
                            {totalCompletionsAllTime}
                        </span>
                        <span className="text-xs font-medium text-blue-100 uppercase tracking-wide relative z-10">
                            Total Completions
                        </span>
                    </div>

                    <div className="bg-white dark:bg-white/5 p-5 rounded-2xl flex flex-col justify-center items-center text-center border border-slate-100 dark:border-white/5 shadow-sm relative overflow-hidden group backdrop-blur-sm transition-all duration-300 hover:shadow-lg dark:hover:bg-white/10">
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500" />
                        <span className="text-4xl font-bold text-slate-800 dark:text-white block mb-1 group-hover:scale-110 transition-transform duration-300">
                            {habits.length}
                        </span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                            Active Habits
                        </span>
                    </div>

                    {/* Motivational Card */}
                    <div className="col-span-2 bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 dark:from-violet-500/10 dark:to-fuchsia-500/10 border border-violet-100 dark:border-violet-500/20 p-5 rounded-2xl flex items-center justify-between">
                        <div>
                            <span className="text-lg font-bold text-slate-800 dark:text-slate-100 block mb-1">
                                Keep it up!
                            </span>
                            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                Consistency is key.
                            </span>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400">
                            <span className="text-xl">🔥</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Insights;
