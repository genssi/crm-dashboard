import React, { useState, useEffect, useRef } from "react";
import type { TaskPriority } from "../../../store/useTaskStore";

interface TaskFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (
        title: string,
        description: string,
        priority: TaskPriority,
        dueDate: string,
    ) => void;
    darkMode: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
    isOpen,
    onClose,
    onSubmit,
    darkMode,
}) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskPriority>("medium");
    const [dueDate, setDueDate] = useState("");
    const titleRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => titleRef.current?.focus(), 50);
        }
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onSubmit(title, description, priority, dueDate);
        setTitle("");
        setDescription("");
        setPriority("medium");
        setDueDate("");
    };

    if (!isOpen) return null;

    return (
        <form
            onSubmit={handleSubmit}
            className={`border p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col gap-4 w-full max-w-xl mx-auto transition-all duration-200 ${
                darkMode
                    ? "bg-[#111c2e] border-gray-800"
                    : "bg-white border-gray-200"
            }`}
        >
            <div className="flex items-center justify-between">
                <h3
                    className={`font-bold text-base sm:text-lg ${darkMode ? "text-gray-100" : "text-gray-800"}`}
                >
                    Новая задача
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded bg-gray-500/10 text-gray-400 font-medium hidden sm:inline">
                    Esc для отмены
                </span>
            </div>

            <div className="flex flex-col gap-1.5">
                <label
                    className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                >
                    Название задачи *
                </label>
                <input
                    ref={titleRef}
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Например: Оптимизировать SQL-запросы"
                    className={`w-full px-4 py-2.5 border rounded-xl text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        darkMode
                            ? "bg-[#0b0f19] border-gray-800 text-gray-100"
                            : "bg-white border-gray-200 text-gray-900"
                    }`}
                    required
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <label
                    className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                >
                    Описание
                </label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Добавьте контекст или технические детали..."
                    rows={3}
                    className={`w-full px-4 py-2.5 border rounded-xl text-xs sm:text-sm transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        darkMode
                            ? "bg-[#0b0f19] border-gray-800 text-gray-100"
                            : "bg-white border-gray-200 text-gray-900"
                    }`}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                    <label
                        className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                    >
                        Приоритет
                    </label>
                    <div className="flex gap-2">
                        {(["low", "medium", "high"] as const).map((p) => {
                            const colors = {
                                low: "bg-emerald-500/10 border-emerald-500 text-emerald-500",
                                medium: "bg-amber-500/10 border-amber-500 text-amber-500",
                                high: "bg-red-500/10 border-red-500 text-red-500",
                            };
                            const isSelected = priority === p;
                            return (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setPriority(p)}
                                    className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                                        isSelected
                                            ? `${colors[p]} font-extrabold ring-1 ring-offset-0`
                                            : darkMode
                                              ? "border-gray-800 text-gray-400 bg-gray-900/30 hover:border-gray-700"
                                              : "border-gray-200 text-gray-500 bg-gray-50 hover:bg-gray-100"
                                    }`}
                                >
                                    {p === "low"
                                        ? "Низкий"
                                        : p === "medium"
                                          ? "Средний"
                                          : "Высокий"}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                    >
                        Дедлайн
                    </label>
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className={`w-full px-4 py-2 border rounded-xl text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                            darkMode
                                ? "bg-[#0b0f19] border-gray-800 text-gray-100"
                                : "bg-white border-gray-200 text-gray-900"
                        }`}
                        style={{ colorScheme: darkMode ? "dark" : "light" }}
                    />
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                >
                    Отмена
                </button>
                <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-colors shadow-sm"
                >
                    Добавить на доску
                </button>
            </div>
        </form>
    );
};
