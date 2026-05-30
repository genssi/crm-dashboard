import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
    id: string;
    title: string;
    description: string;
    status: "todo" | "in-progress" | "done";
    priority: TaskPriority;
    dueDate?: string;
}

interface TaskState {
    tasks: Task[];
    darkMode: boolean;
    toggleDarkMode: () => void;
    addTask: (title: string, description: string, priority: TaskPriority, dueDate?: string) => void;
    deleteTask: (id: string) => void;
    updateTaskStatus: (id: string, status: "todo" | "in-progress" | "done",) => void;
}

// демо-данные
const INITIAL_DEMO_TASKS: Task[] = [
    {
        id: "demo-task-1",
        title: "Интегрировать API электронного документооборота",
        description:
            "Разработать слой сервисов для интеграции с бэкендом туристического агентства, настроить обработку ошибок и JWT авторизацию.",
        status: "todo",
        priority: "high",
        dueDate: "2026-06-05",
    },
    {
        id: "demo-task-2",
        title: "Оптимизировать адаптивную верстку доски",
        description:
            "Исправить баг с горизонтальным скроллом на экранах в районе 970px. Изолировать overflow для контейнера колонок.",
        status: "in-progress",
        priority: "medium",
        dueDate: "2026-06-01",
    },
    {
        id: "demo-task-3",
        title: "Настроить конфигурацию Vite и Tailwind CSS",
        description:
            "Базовая инициализация проекта CoreCRM, развертывание структуры папок, подключение шрифтов и кастомной палитры.",
        status: "done",
        priority: "low",
        dueDate: "2026-05-28",
    },
];

export const useTaskStore = create<TaskState>()(
    persist(
        (set) => ({
            tasks: INITIAL_DEMO_TASKS,
            darkMode: false,
            toggleDarkMode: () =>
                set((state) => ({ darkMode: !state.darkMode })),

            addTask: (title, description, priority, dueDate) =>
                set((state) => ({
                    tasks: [
                        ...state.tasks,
                        {
                            id: crypto.randomUUID(),
                            title,
                            description,
                            status: "todo",
                            priority,
                            dueDate: dueDate || undefined,
                        },
                    ],
                })),

            deleteTask: (id) =>
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                })),

            updateTaskStatus: (id, status) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, status } : task,
                    ),
                })),
        }),
        {
            name: "core-crm-tasks", // Уникальный ключ, под которым доска будет сохраняться в LocalStorage браузера
        },
    ),
);
