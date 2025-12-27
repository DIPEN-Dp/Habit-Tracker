import React from 'react';
import clsx from 'clsx';
import Navbar from './Navbar';

const Layout = ({ children }) => {

    return (
        <div className={clsx(
            "min-h-screen flex flex-col transition-colors duration-200 font-sans",
            "bg-gray-50 text-slate-900",
            "dark:bg-transparent dark:text-slate-100"
        )}>
            <Navbar />
            <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 md:px-8 md:py-12 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
};

export default Layout;
