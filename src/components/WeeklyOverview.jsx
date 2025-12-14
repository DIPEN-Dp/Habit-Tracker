import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { startOfDay, subDays, format } from 'date-fns';
import clsx from 'clsx';
import { Check, X } from 'lucide-react';

const WeeklyOverview = () => {
    const { habits } = useHabits();

    if (habits.length === 0) return null;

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

        if (habits.length === 0) return { status: 'none', rate: 0 };
        const rate = completedCount / habits.length;
        return {
            rate,
            isSuccess: rate === 1,
            isPartial: rate > 0 && rate < 1,
            isFail: rate === 0
        };
    };

    return (
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">
                Last 7 Days
            </h3>
            <div className="grid grid-cols-7 gap-2">
                {days.map(({ dayName, dateStr }, index) => {
                    const { isSuccess, isPartial, isFail } = getDayStatus(dateStr);
                    const isToday = index === 6;

                    return (
                        <div key={dateStr} className="flex flex-col items-center gap-2">
                            <span className={clsx(
                                "text-xs font-medium uppercase",
                                isToday ? "text-primary-600 dark:text-primary-400 font-bold" : "text-slate-400"
                            )}>
                                {dayName}
                            </span>

                            <div className={clsx(
                                "w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all",
                                isSuccess && "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
                                isPartial && "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
                                isFail && "bg-slate-100 text-slate-300 dark:bg-slate-800 dark:text-slate-600",
                                isToday && isFail && "ring-2 ring-primary-500/20"
                            )}>
                                {isSuccess && <Check className="w-5 h-5" />}
                                {isPartial && <div className="w-2 h-2 rounded-full bg-current" />}
                                {isFail && <X className="w-4 h-4" />}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default WeeklyOverview;
