import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { Moon, Sun } from 'lucide-react';
import clsx from 'clsx';

const Header = () => {
    const { theme, toggleTheme } = useHabits();

    return (
        <header className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent dark:from-primary-400 dark:to-primary-200">
                    Daily Habits
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    Build consistency, one day at a time.
                </p>
            </div>

            <button
                onClick={toggleTheme}
                className={clsx(
                    "p-2 rounded-xl transition-all duration-200",
                    "bg-white dark:bg-slate-800 shadow-sm hover:shadow-md",
                    "border border-slate-200 dark:border-slate-700",
                    "hover:scale-105 active:scale-95"
                )}
                aria-label="Toggle theme"
            >
                {theme === 'dark' ? (
                    <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                    <Moon className="w-5 h-5 text-slate-600" />
                )}
            </button>
        </header>
    );
};

export default Header;
