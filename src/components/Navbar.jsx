import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart2, CheckSquare, Menu, X } from 'lucide-react';
import { useHabits } from '../contexts/HabitContext'; // Correct context
import clsx from 'clsx';
import { Moon, Sun } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme } = useHabits(); // Use global theme state
    const isDark = theme === 'dark';

    const navItems = [
        { path: '/', name: 'Dashboard', icon: LayoutDashboard },
        { path: '/habits', name: 'To-Do', icon: CheckSquare },
        { path: '/analytics', name: 'Analytics', icon: BarChart2 },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-xl border-b border-slate-100 dark:border-white/5 shadow-sm transition-all">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-candy-pink to-purple-500 flex items-center justify-center shadow-lg shadow-pink-500/20 transform rotate-3 hover:rotate-12 transition-transform duration-300">
                            <span className="text-white font-black text-xl">H</span>
                        </div>
                        <span className="font-black text-2xl tracking-tight text-slate-800 dark:text-white hidden sm:block">
                            Habit<span className="text-primary-500">Tracker</span>
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-6 bg-slate-50 dark:bg-white/5 p-2 rounded-full border border-slate-100 dark:border-white/5 backdrop-blur-sm">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300",
                                    isActive
                                        ? "bg-white dark:bg-slate-700 text-primary-500 shadow-sm scale-105"
                                        : "text-slate-500 dark:text-slate-400 hover:text-primary-500 hover:bg-white/50 dark:hover:bg-slate-700/50"
                                )}
                            >
                                <item.icon size={18} strokeWidth={2.5} />
                                <span>{item.name}</span>
                            </NavLink>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-slate-700 transition-all"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700">
                            <div className="text-right hidden lg:block">
                                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Ricky</p>
                                <p className="text-xs text-slate-400 font-bold">PRO</p>
                            </div>
                            <div className="w-10 h-10 rounded-2xl bg-candy-mint flex items-center justify-center text-white shadow-md shadow-green-500/20 hover:scale-110 transition-transform cursor-pointer">
                                😎
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 p-4 shadow-xl flex flex-col gap-2 animate-in slide-in-from-top-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive }) => clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all",
                                isActive
                                    ? "bg-primary-50 dark:bg-primary-900/10 text-primary-600 dark:text-primary-400"
                                    : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                            )}
                        >
                            <item.icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 px-2">
                        <div className="w-10 h-10 rounded-2xl bg-candy-mint flex items-center justify-center text-white shadow-md">
                            😎
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Ricky</p>
                            <p className="text-xs text-slate-400 font-bold">PRO Member</p>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
