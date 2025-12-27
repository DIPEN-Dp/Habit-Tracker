import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, BarChart2, Menu, X, ChevronRight } from 'lucide-react';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    // Mobile toggle state could be lifted up, but for now let's keep it simple or rely on CSS. 
    // Actually, for a superior design, let's make it responsive.
    // For this step, I'll focus on desktop sidebar that can collapse, and maybe a mobile bottom bar or drawer later.
    // Let's implement a collapsible desktop sidebar.

    const navItems = [
        { path: '/', name: 'Dashboard', icon: LayoutDashboard },
        { path: '/habits', name: 'My Habits', icon: CheckSquare },
        { path: '/analytics', name: 'Analytics', icon: BarChart2 },
    ];

    return (
        <>
            {/* Desktop Floating Dock */}
            <aside
                className={`
                    hidden md:flex flex-col h-[calc(100vh-2rem)] sticky top-4 ml-4 rounded-[2.5rem]
                    bg-white dark:bg-gray-900 shadow-xl shadow-blue-900/5
                    transition-all duration-300 ease-in-out z-20
                    ${isCollapsed ? 'w-24' : 'w-72'}
                `}
            >
                {/* Header / Toggle */}
                <div className="flex items-center justify-between p-6">
                    <div className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-candy-pink to-purple-500 flex items-center justify-center shrink-0 shadow-lg shadow-pink-500/20 transform rotate-3">
                            <span className="text-white font-black text-xl">H</span>
                        </div>
                        <span className="font-bold text-2xl text-gray-800 dark:text-white whitespace-nowrap tracking-tight">HabitTracker</span>
                    </div>
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:bg-candy-yellow hover:text-white text-gray-400 transition-all hover:rotate-12 hover:scale-110 shadow-sm"
                    >
                        {isCollapsed ? <ChevronRight size={20} strokeWidth={3} /> : <Menu size={20} strokeWidth={3} />}
                    </button>
                </div>

                {/* Nav Items */}
                <div className="flex-1 px-4 py-4 space-y-3">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                flex items-center gap-4 px-4 py-4 rounded-3xl transition-all duration-300 group relative
                                ${isActive
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105'
                                    : 'text-gray-500 hover:bg-primary-50 hover:text-primary-500'}
                            `}
                        >
                            <item.icon size={24} strokeWidth={2.5} className={`shrink-0 transition-transform duration-300 ${!isCollapsed && 'group-hover:rotate-12'}`} />

                            <span className={`
                                font-bold whitespace-nowrap transition-all duration-300
                                ${isCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}
                            `}>
                                {item.name}
                            </span>
                        </NavLink>
                    ))}
                </div>

                {/* Footer User Info */}
                <div className="p-6">
                    <div className={`bg-gray-50 dark:bg-gray-800 rounded-3xl p-3 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                        <div className="w-10 h-10 rounded-2xl bg-candy-mint flex items-center justify-center text-white shrink-0 shadow-md shadow-green-500/20">
                            😎
                        </div>
                        <div className={`overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
                            <p className="text-sm font-bold text-gray-700 dark:text-gray-200">Ricky</p>
                            <p className="text-xs text-gray-400 font-medium">Pro Member</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
