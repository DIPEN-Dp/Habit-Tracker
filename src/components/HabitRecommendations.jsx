import React from 'react';
import { Plus } from 'lucide-react';
import { useHabits } from '../contexts/HabitContext';

const RECOMMENDATIONS = [
    { id: 'rec_1', name: 'Drink 2L Water', icon: '💧' },
    { id: 'rec_2', name: 'Read 30 mins', icon: '📖' },
    { id: 'rec_3', name: 'Exercise', icon: '🏋️' },
    { id: 'rec_4', name: 'Meditate', icon: '🧘' },
    { id: 'rec_5', name: 'Sleep 8 Hours', icon: '😴' },
    { id: 'rec_6', name: 'No Sugar', icon: '🚫' },
];

const HabitRecommendations = ({ onSelect }) => {
    return (
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                Quick Start with Templates
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {RECOMMENDATIONS.map((rec) => (
                    <button
                        key={rec.id}
                        onClick={() => onSelect(rec.name)}
                        className="flex items-center gap-2 p-3 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-700/80 border border-white/20 dark:border-gray-700/30 transition-all duration-200 group text-left"
                    >
                        <span className="text-xl">{rec.icon}</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-violet-600 dark:group-hover:text-violet-400">
                            {rec.name}
                        </span>
                        <Plus className="w-4 h-4 ml-auto text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default HabitRecommendations;
