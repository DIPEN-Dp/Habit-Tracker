import React, { useState } from 'react';
import { useHabits } from '../contexts/HabitContext';
import { Plus } from 'lucide-react';
import HabitRecommendations from './HabitRecommendations';

const AddHabitForm = () => {
    const [name, setName] = useState('');
    const { addHabit } = useHabits();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            addHabit(name.trim());
            setName('');
        }
    };

    const handleRecommendationSelect = (habitName) => {
        addHabit(habitName);
    };

    return (
        <div className="mb-8">
            <HabitRecommendations onSelect={handleRecommendationSelect} />
            <form onSubmit={handleSubmit} className="relative">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Add a new habit..."
                        className="w-full pl-4 pr-14 py-4 rounded-2xl border-none bg-white dark:bg-white/5 shadow-sm focus:shadow-md focus:ring-2 focus:ring-primary-500 transition-all text-slate-700 dark:text-slate-200 placeholder-slate-400 text-lg backdrop-blur-sm"
                    />
                    <button
                        type="submit"
                        disabled={!name.trim()}
                        className="absolute right-2 p-2 bg-primary-500 hover:bg-primary-600 active:scale-95 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Add habit"
                    >
                        <Plus className="w-6 h-6" />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddHabitForm;
