
import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import HabitItem from './HabitItem';
import { useHabits } from '../contexts/HabitContext';
import { ClipboardList } from 'lucide-react';

// Wrapper for Sortable Item
const SortableHabitItem = ({ habit }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: habit.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 'auto',
        position: 'relative',
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <HabitItem habit={habit} isDragging={isDragging} />
        </div>
    );
};

const DraggableHabitList = () => {
    const { habits, moveHabit } = useHabits();

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8, // Require 8px movement before drag starts (prevents accidental drags on click)
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            const oldIndex = habits.findIndex((h) => h.id === active.id);
            const newIndex = habits.findIndex((h) => h.id === over.id);

            moveHabit(oldIndex, newIndex);
        }
    };

    if (habits.length === 0) {
        return (
            <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 dark:bg-white/5 border-2 border-dashed border-slate-200 dark:border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-slate-300 dark:hover:border-white/20">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-white/5 mb-4 text-slate-400">
                    <ClipboardList className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-slate-600 dark:text-slate-300 mb-1">
                    No habits yet
                </h3>
                <p className="text-slate-400 text-sm">
                    Add your first habit above to get started!
                </p>
            </div>
        );
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={habits.map(h => h.id)}
                strategy={verticalListSortingStrategy}
            >
                <div className="space-y-4">
                    {habits.map((habit) => (
                        <SortableHabitItem key={habit.id} habit={habit} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};

export default DraggableHabitList;
