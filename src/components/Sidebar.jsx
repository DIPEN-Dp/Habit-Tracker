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
        <aside
            className={`
                hidden md:flex flex-col h-screen sticky top-0
                bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800
                transition-all duration-300 ease-in-out z-20
                ${isCollapsed ? 'w-20' : 'w-64'}
            `}
        >
            {/* Header / Toggle */}
            <div className="flex items-center justify-between p-6">
                <div className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center shrink-0">
                        <span className="text-white font-bold text-lg">H</span>
                    </div>
                    <span className="font-bold text-xl text-gray-800 dark:text-white whitespace-nowrap">HabitTracker</span>
                </div>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Nav Items */}
            <div className="flex-1 px-4 py-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative
                            ${isActive
                                ? 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'}
                        `}
                    >
                        <item.icon size={22} className={`shrink-0 transition-transform duration-200 ${!isCollapsed && 'group-hover:scale-110'}`} />

                        <span className={`
                            font-medium whitespace-nowrap transition-all duration-300
                            ${isCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}
                        `}>
                            {item.name}
                        </span>

                        {/* Hover Tooltip for Collapsed State */}
                        {isCollapsed && (
                            <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                                {item.name}
                            </div>
                        )}
                    </NavLink>
                ))}
            </div>

            {/* Footer User Info (Optional) */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-800">
                <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 shrink-0">
                        👤
                    </div>
                    <div className={`overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">User</p>
                        <p className="text-xs text-gray-500">Pro Member</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
