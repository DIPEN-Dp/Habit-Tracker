import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const QUOTES = [
    "Small steps every day lead to big changes over time.",
    "Success is the sum of small efforts, repeated day in and day out.",
    "The secret of your future is hidden in your daily routine.",
    "Don't break the chain.",
    "Consistency is what transforms average into excellence.",
    "Motivation is what gets you started. Habit is what keeps you going.",
    "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    "Your life changes the moment a new habit is chosen.",
];

const Inspiration = () => {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        // Pick a random quote on mount
        const random = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        setQuote(random);
    }, []);

    return (
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 dark:from-white/5 dark:to-white/10 p-6 rounded-2xl mb-8 border border-slate-100 dark:border-white/5 backdrop-blur-md relative overflow-hidden group hover:shadow-md transition-all duration-300 dark:hover:bg-white/10">
            <div className="absolute top-0 right-0 -mt-2 -mr-2 text-primary-500/10 dark:text-primary-500/5">
                <Quote size={100} strokeWidth={4} />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-primary-600 dark:text-primary-400 font-bold uppercase text-xs tracking-wider">
                    <Quote size={14} />
                    <span>Daily Inspiration</span>
                </div>
                <p className="text-slate-700 dark:text-slate-200 text-lg font-medium italic leading-relaxed">
                    "{quote}"
                </p>
            </div>
        </div>
    );
};

export default Inspiration;
