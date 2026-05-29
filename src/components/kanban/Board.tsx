import React, { useState } from "react";
import { Column } from "./Column";
import { useTaskStore } from "../../store/useTaskStore";

export const Board: React.FC = () => {
    const addTask = useTaskStore((state) => state.addTask);

    // локальный стейт
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask(title, description);
        setTitle("");
        setDescription("");
        setIsOpen(false);
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Панель управления доской */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-5">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                        Рабочее пространство
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Управляйте коммерческими задачами и проектами в реальном
                        времени
                    </p>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 shadow-sm hover:shadow active:scale-95"
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                        />
                    </svg>
                    Создать задачу
                </button>
            </div>

            {/* Модальная форма добавления задачи */}
            {isOpen && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm flex flex-col gap-4 max-w-xl transition-all duration-200"
                >
                    <h3 className="font-bold text-gray-800 text-lg">
                        Новая задача
                    </h3>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Название задачи *
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Например: Оптимизировать SQL-запросы"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Описание
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Добавьте контекст или технические детали..."
                            rows={3}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors resize-none"
                        />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-colors"
                        >
                            Отмена
                        </button>
                        <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium text-sm transition-colors shadow-sm"
                        >
                            Добавить на доску
                        </button>
                    </div>
                </form>
            )}

            {/* Сетка колонок */}
            <div className="flex flex-col md:flex-row gap-6 items-start overflow-x-auto pb-4">
                <Column title="Нужно сделать" status="todo" />
                <Column title="В работе" status="in-progress" />
                <Column title="Готово" status="done" />
            </div>
        </div>
    );
};
