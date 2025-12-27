import React, { createContext, useContext, useState, useEffect } from 'react';
import { startOfDay, format, subDays } from 'date-fns';

const HabitContext = createContext();

export const useHabits = () => {
    const context = useContext(HabitContext);
    if (!context) {
        throw new Error('useHabits must be used within a HabitProvider');
    }
    return context;
};

export const HabitProvider = ({ children }) => {
    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('habits');
        return saved ? JSON.parse(saved) : [];
    });

    const [theme, setTheme] = useState(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            return 'dark';
        } else {
            return 'light';
        }
    });

    useEffect(() => {
        localStorage.setItem('habits', JSON.stringify(habits));
    }, [habits]);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const addHabit = (name) => {
        const newHabit = {
            id: crypto.randomUUID(),
            name,
            completedDates: [],
            createdAt: new Date().toISOString(),
        };
        setHabits(prev => [...prev, newHabit]);
    };

    const deleteHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id));
    };

    const toggleHabit = (id) => {
        const todayStr = format(startOfDay(new Date()), 'yyyy-MM-dd');
        setHabits(prev => prev.map(habit => {
            if (habit.id === id) {
                const isCompletedToday = habit.completedDates.includes(todayStr);
                let newCompletedDates;
                if (isCompletedToday) {
                    newCompletedDates = habit.completedDates.filter(d => d !== todayStr);
                } else {
                    newCompletedDates = [...habit.completedDates, todayStr];
                }
                return { ...habit, completedDates: newCompletedDates };
            }
            return habit;
        }));
    };

    const getHabitStats = (habit) => {
        const todayStr = format(startOfDay(new Date()), 'yyyy-MM-dd');
        const yesterdayStr = format(subDays(startOfDay(new Date()), 1), 'yyyy-MM-dd');

        // Check if completed today
        const isCompletedToday = habit.completedDates.includes(todayStr);

        // Calculate Streak
        let streak = 0;

        // If completed today, start counting from today.
        // If not completed today, start counting from yesterday (if completed).
        // If neither, streak is 0.

        let currentCheckDate = new Date();
        // Normalize to start of day
        currentCheckDate = startOfDay(currentCheckDate);

        // If not completed today, we check if the streak is kept alive by yesterday
        if (!isCompletedToday) {
            // If not completed yesterday either, streak is broken -> 0
            if (!habit.completedDates.includes(yesterdayStr)) {
                return { streak: 0, isCompletedToday };
            }
            // Start checking from yesterday
            currentCheckDate = subDays(currentCheckDate, 1);
        }

        // Count backwards
        while (true) {
            const dateStr = format(currentCheckDate, 'yyyy-MM-dd');
            if (habit.completedDates.includes(dateStr)) {
                streak++;
                currentCheckDate = subDays(currentCheckDate, 1);
            } else {
                break;
            }
        }

        return { streak, isCompletedToday };
    };

    const moveHabit = (oldIndex, newIndex) => {
        setHabits((items) => {
            const result = Array.from(items);
            const [removed] = result.splice(oldIndex, 1);
            result.splice(newIndex, 0, removed);
            return result;
        });
    };

    return (
        <HabitContext.Provider value={{
            habits,
            addHabit,
            deleteHabit,
            toggleHabit,
            getHabitStats,
            moveHabit, // Export moveHabit
            theme,
            toggleTheme
        }}>
            {children}
        </HabitContext.Provider>
    );
};
