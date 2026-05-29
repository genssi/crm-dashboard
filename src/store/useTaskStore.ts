import { create } from "zustand";

export interface Task {
    id: string;
    title: string;
    description: string;
    status: "todo" | "in-progress" | "done";
}

interface TaskState {
    tasks: Task[];
    addTask: (title: string, description: string) => void;
    deleteTask: (id: string) => void;
    updateTaskStatus: (
        id: string,
        status: "todo" | "in-progress" | "done",
    ) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
    tasks: [
        {
            id: "1",
            title: "Zustand",
            description: "Базовый концепт стейт-менеджмента",
            status: "in-progress",
        },
    ],

    // Функция для добавления задачи
    addTask: (title, description) =>
        set((state) => ({
            tasks: [
                ...state.tasks,
                {
                    id: crypto.randomUUID(),
                    title,
                    description,
                    status: "todo",
                },
            ],
        })),

    // Функция для удаления задачи
    deleteTask: (id) =>
        set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== id),
        })),
    // Функция обновления статуса задачи
    updateTaskStatus: (id, status) =>
        set((state) => ({
            tasks: state.tasks.map((task) => task.id === id ? {...task, status} : task),
        })),
}));
