import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { Check, Flame, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import confetti from 'canvas-confetti';

const HabitItem = ({ habit, isDragging }) => {
    const { toggleHabit, deleteHabit, getHabitStats } = useHabits();
    const { streak, isCompletedToday } = getHabitStats(habit);

    const handleToggle = () => {
        if (!isCompletedToday) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'] // Blue theme confetti
            });
        }
        toggleHabit(habit.id);
    };

    return (
        <div className={clsx(
            "group flex items-center justify-between p-4 mb-3 rounded-3xl transition-all duration-300", // rounded-3xl for bubble look
            "bg-white dark:bg-white/5 shadow-sm hover:shadow-lg border border-transparent dark:border-white/5 backdrop-blur-sm",
            isDragging ? "opacity-50 scale-105 shadow-2xl rotate-2 ring-2 ring-primary-400 z-50 cursor-grabbing" : "hover:scale-[1.02] active:scale-[0.98] cursor-grab", // Drag styles
            isCompletedToday
                ? "bg-primary-50/50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/30"
                : "hover:border-primary-100 dark:hover:border-white/10"
        )}>
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={handleToggle}
                    className={clsx(
                        "flex items-center justify-center w-12 h-12 rounded-2xl border-2 transition-all duration-300", // Larger touch target, squircle
                        isCompletedToday
                            ? "bg-primary-500 border-primary-500 text-white scale-110 rotate-3 shadow-md shadow-primary-500/30" // Fun rotation
                            : "border-slate-200 dark:border-slate-600 hover:border-primary-400 text-transparent hover:scale-110"
                    )}
                >
                    <Check className={clsx("w-6 h-6 stroke-[3] transition-transform", isCompletedToday ? "scale-100" : "scale-0")} />
                </button>

                <span className={clsx(
                    "text-lg font-bold transition-all duration-300",
                    isCompletedToday
                        ? "text-primary-300 dark:text-primary-700/50 line-through decoration-2 decoration-primary-200" // Blue-ish completed text
                        : "text-slate-700 dark:text-slate-200"
                )}>
                    {habit.name}
                </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <div className={clsx(
                    "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-black transition-all transform hover:scale-110",
                    streak > 0
                        ? "bg-sky-100 dark:bg-sky-900/30 text-sky-500 dark:text-sky-400 ring-2 ring-sky-100 dark:ring-sky-900/30"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500"
                )}>
                    <Flame className={clsx("w-4 h-4", streak > 0 && "fill-current animate-pulse")} />
                    <span>{streak}</span>
                </div>

                <button
                    onClick={() => confirm('Delete this habit?') && deleteHabit(habit.id)}
                    className="opacity-0 group-hover:opacity-100 p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all hover:rotate-12"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default HabitItem;
