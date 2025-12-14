import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import clsx from 'clsx';

const Layout = ({ children }) => {
    const { theme } = useHabits();

    return (
        <div className={clsx(
            "min-h-screen transition-colors duration-200",
            "bg-gray-50 text-slate-900",
            "dark:bg-slate-900 dark:text-slate-100"
        )}>
            <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
                {children}
            </div>
        </div>
    );
};

export default Layout;
