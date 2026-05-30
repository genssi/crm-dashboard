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

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      darkMode: false,
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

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
            task.id === id ? { ...task, status } : task
          ),
        })),
    }),
    {
      name: "core-crm-tasks", // Уникальный ключ, под которым доска будет сохраняться в LocalStorage браузера
    }
  )
);