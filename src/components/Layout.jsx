import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import clsx from 'clsx';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const { theme } = useHabits();

    return (
        <div className={clsx(
            "min-h-screen flex transition-colors duration-200",
            "bg-gray-50 text-slate-900",
            "dark:bg-slate-900 dark:text-slate-100"
        )}>
            <Sidebar />
            <main className="flex-1 max-w-5xl mx-auto px-4 py-8 md:px-8 md:py-12 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
};

export default Layout;
