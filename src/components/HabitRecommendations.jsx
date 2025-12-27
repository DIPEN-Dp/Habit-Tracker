import React from 'react';
import { Plus, Droplets, BookOpen, Dumbbell, Flower, Moon, Ban } from 'lucide-react';
import { useHabits } from '../contexts/HabitContext';

const RECOMMENDATIONS = [
    { id: 'rec_1', name: 'Drink 2L Water', icon: Droplets, color: 'text-blue-500' },
    { id: 'rec_2', name: 'Read 30 mins', icon: BookOpen, color: 'text-amber-500' },
    { id: 'rec_3', name: 'Exercise', icon: Dumbbell, color: 'text-orange-500' },
    { id: 'rec_4', name: 'Meditate', icon: Flower, color: 'text-rose-500' },
    { id: 'rec_5', name: 'Sleep 8 Hours', icon: Moon, color: 'text-indigo-500' },
    { id: 'rec_6', name: 'No Sugar', icon: Ban, color: 'text-red-500' },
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
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/50 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 border border-white/20 dark:border-white/5 transition-all duration-300 group text-left shadow-sm hover:shadow backdrop-blur-sm"
                    >
                        <div className={`p-2 rounded-lg bg-gray-50 dark:bg-white/10 ${rec.color}`}>
                            <rec.icon size={20} />
                        </div>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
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
