import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { Check, Flame, Trash2 } from 'lucide-react';
import clsx from 'clsx';

const HabitItem = ({ habit }) => {
    const { toggleHabit, deleteHabit, getHabitStats } = useHabits();
    const { streak, isCompletedToday } = getHabitStats(habit);

    return (
        <div className={clsx(
            "group flex items-center justify-between p-4 mb-3 rounded-2xl transition-all duration-300",
            "bg-white dark:bg-slate-800 shadow-sm hover:shadow-md",
            "border border-transparent hover:border-slate-100 dark:hover:border-slate-700",
            isCompletedToday && "bg-primary-50/50 dark:bg-primary-900/10"
        )}>
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => toggleHabit(habit.id)}
                    className={clsx(
                        "flex items-center justify-center w-8 h-8 rounded-xl border-2 transition-all duration-300",
                        isCompletedToday
                            ? "bg-primary-500 border-primary-500 text-white scale-110"
                            : "border-slate-300 dark:border-slate-600 hover:border-primary-400 text-transparent"
                    )}
                >
                    <Check className="w-5 h-5 stroke-[3]" />
                </button>

                <span className={clsx(
                    "text-lg font-medium transition-all duration-300",
                    isCompletedToday
                        ? "text-slate-400 dark:text-slate-500 line-through decoration-2 decoration-slate-300 dark:decoration-slate-600"
                        : "text-slate-700 dark:text-slate-200"
                )}>
                    {habit.name}
                </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <div className={clsx(
                    "flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold transition-colors",
                    streak > 0
                        ? "bg-amber-100/80 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500"
                )}>
                    <Flame className={clsx("w-4 h-4", streak > 0 && "fill-current")} />
                    <span>{streak}</span>
                </div>

                <button
                    onClick={() => confirm('Delete this habit?') && deleteHabit(habit.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default HabitItem;
