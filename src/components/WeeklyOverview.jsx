import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { startOfDay, subDays, format } from 'date-fns';
import clsx from 'clsx';
import { Check, X } from 'lucide-react';

const WeeklyOverview = () => {
    const { habits } = useHabits();


    const days = Array.from({ length: 7 }, (_, i) => {
        const date = subDays(startOfDay(new Date()), 6 - i);
        return {
            date,
            dayName: format(date, 'EEE'),
            dateStr: format(date, 'yyyy-MM-dd')
        };
    });

    const getDayStatus = (dateStr) => {
        let completedCount = 0;
        habits.forEach(habit => {
            if (habit.completedDates.includes(dateStr)) {
                completedCount++;
            }
        });

        // Simple logic: If all habits done -> Success, Some -> Partial, None -> Fail?
        // Or just a percentage?
        // Requirement says: "Show ✔ or ✖ for each day".
        // "Calculate weekly completion consistency".
        // I'll define "Success" as >= 50% or maybe 100%? Let's say >= 1 for now to show something, or maybe ratio.
        // Let's do a completion rate for the day.

        if (habits.length === 0) return { status: 'none', rate: 0, isSuccess: false, isPartial: false, isFail: true };
        const rate = completedCount / habits.length;
        return {
            rate,
            isSuccess: rate === 1,
            isPartial: rate > 0 && rate < 1,
            isFail: rate === 0
        };
    };

    // Calculate Weekly Consistency
    const successDays = days.filter(({ dateStr }) => getDayStatus(dateStr).isSuccess).length;
    const weeklyConsistency = Math.round((successDays / 7) * 100);

    return (
        <div className="mt-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                        Last 7 Days
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-1">Your activity summary for the week.</p>
                </div>

                <div className="flex flex-col items-end gap-1.5 min-w-[200px]">
                    <div className="flex justify-between w-full text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <span>Weekly Consistency</span>
                        <span className="text-primary-500">{weeklyConsistency}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 dark:bg-white/5 rounded-md p-0.5 relative shadow-inner border border-slate-200/50 dark:border-white/5">
                        {/* Battery Cap */}
                        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-r-sm" />

                        <div
                            className="h-full bg-gradient-to-r from-primary-500 via-candy-pink to-primary-500 rounded-[3px] transition-all duration-1000 ease-out animate-liquid battery-glow"
                            style={{ width: `${weeklyConsistency}%` }}
                        />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-7 gap-3">
                {days.map(({ dayName, dateStr }, index) => {
                    const { isSuccess, isPartial, isFail } = getDayStatus(dateStr);
                    const isToday = index === 6;

                    return (
                        <div
                            key={dateStr}
                            className={clsx(
                                "flex flex-col items-center justify-center p-3 rounded-3xl transition-all duration-300 border cursor-default group",
                                isToday
                                    ? "bg-white dark:bg-white/10 border-primary-500 shadow-xl shadow-primary-500/20 scale-110 z-10 backdrop-blur-md"
                                    : "bg-white dark:bg-white/5 border-transparent hover:border-slate-200 dark:hover:bg-white/10 hover:scale-105 backdrop-blur-sm"
                            )}
                        >
                            <span className={clsx(
                                "text-xs font-bold uppercase mb-2",
                                isToday ? "text-primary-600 dark:text-primary-400" : "text-slate-400"
                            )}>
                                {dayName}
                            </span>

                            <div className={clsx(
                                "w-10 h-10 rounded-2xl flex items-center justify-center transition-all shadow-sm group-hover:rotate-6", // Fun rotation on hover
                                isSuccess && "bg-primary-500 text-white shadow-primary-500/30",
                                isPartial && "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
                                isFail && "bg-slate-100 text-slate-300 dark:bg-slate-700/50 dark:text-slate-600",
                            )}>
                                {isSuccess && <Check className="w-6 h-6 stroke-[3]" />}
                                {isPartial && <div className="w-2.5 h-2.5 rounded-full bg-current" />}
                                {isFail && <X className="w-5 h-5" />}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default WeeklyOverview;
