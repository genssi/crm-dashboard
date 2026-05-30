import React, { useState, useEffect, useRef } from "react";
import { Column } from "./Column";
import { useTaskStore } from "../../store/useTaskStore";
import type { TaskPriority } from "../../store/useTaskStore";
import { DragDropContext } from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";

export const Board: React.FC = () => {
    const tasks = useTaskStore((state) => state.tasks);
    const darkMode = useTaskStore((state) => state.darkMode);
    const addTask = useTaskStore((state) => state.addTask);
    const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const [priority, setPriority] = useState<TaskPriority>("medium");
    const [dueDate, setDueDate] = useState("");

    const titleRef = useRef<HTMLInputElement>(null);

    // Табы включаются только на экранах меньше md (768px)
    const [activeTab, setActiveTab] = useState<"todo" | "in-progress" | "done">(
        "todo",
    );

    // Расчет коммерческих метрик для виджетов
    const totalTasks = tasks.length;
    const inProgressTasks = tasks.filter((t) => t.status === "in-progress",).length;
    const doneTasks = tasks.filter((t) => t.status === "done").length;
    const highPriorityTasks = tasks.filter((t) => t.priority === "high" && t.status !== "done",).length;
    const completionRate = totalTasks ? Math.round((doneTasks / totalTasks) * 100): 0;

    // Автофокус при открытии формы
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                titleRef.current?.focus();
            }, 50);
        }
    }, [isOpen]);

    // Закрытие формы по нажатию на клавишу escape
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask(title, description, priority, dueDate);
        setTitle("");
        setDescription("");
        setPriority("medium");
        setDueDate("");
        setIsOpen(false);
    };

    const handleDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;
        if (!destination) return;
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        updateTaskStatus(
            draggableId,
            destination.droppableId as "todo" | "in-progress" | "done",
        );
    };

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex flex-col gap-6 min-h-[calc(100vh-80px)] justify-between">
                {/* Основной контент */}
                <div className="flex flex-col gap-6 w-full">
                    {/* Панель управления доской */}
                    <div
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5 transition-colors duration-200 ${
                            darkMode ? "border-gray-800" : "border-gray-200"
                        }`}
                    >
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2
                                    className={`text-lg sm:text-xl font-bold tracking-tight transition-colors duration-200 ${darkMode ? "text-white" : "text-gray-900"}`}
                                >
                                    Рабочее пространство
                                </h2>
                                {/* КОРПОРАТИВНЫЙ ВОРДИНГ ВМЕСТО PRODUCTION READY */}
                                <span
                                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border font-bold ${darkMode ? "bg-gray-900/60 border-gray-800 text-indigo-400" : "bg-gray-50 border-gray-200 text-indigo-600"}`}
                                >
                                    v1.0.1-stable
                                </span>
                            </div>
                            <p
                                className={`text-xs sm:text-sm mt-1 transition-colors duration-200 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                            >
                                Управляйте коммерческими задачами и проектами в
                                реальном времени
                            </p>
                        </div>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 shadow-sm hover:shadow shrink-0 active:scale-95 w-full sm:w-auto"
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

                    {/* Виджеты аналитики спринта */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div
                            className={`p-4 rounded-xl border transition-all duration-200 ${darkMode ? "bg-[#111c2e] border-gray-800" : "bg-white border-gray-200"}`}
                        >
                            <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                                Всего задач
                            </p>
                            <p
                                className={`text-xl sm:text-2xl font-bold mt-1 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {totalTasks}
                            </p>
                        </div>
                        <div
                            className={`p-4 rounded-xl border transition-all duration-200 ${darkMode ? "bg-[#111c2e] border-gray-800" : "bg-white border-gray-200"}`}
                        >
                            <p className="text-[10px] uppercase font-bold tracking-wider text-amber-500">
                                В работе
                            </p>
                            <p
                                className={`text-xl sm:text-2xl font-bold mt-1 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {inProgressTasks}
                            </p>
                        </div>
                        <div
                            className={`p-4 rounded-xl border transition-all duration-200 ${darkMode ? "bg-[#111c2e] border-gray-800" : "bg-white border-gray-200"}`}
                        >
                            <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-500">
                                Прогресс
                            </p>
                            <p
                                className={`text-xl sm:text-2xl font-bold mt-1 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {completionRate}%
                            </p>
                        </div>
                        <div
                            className={`p-4 rounded-xl border transition-all duration-200 ${darkMode ? "bg-[#111c2e] border-gray-800" : "bg-white border-gray-200"}`}
                        >
                            <p className="text-[10px] uppercase font-bold tracking-wider text-red-500">
                                Критические
                            </p>
                            <p
                                className={`text-xl sm:text-2xl font-bold mt-1 transition-colors ${darkMode ? "text-white" : "text-gray-900"}`}
                            >
                                {highPriorityTasks}
                            </p>
                        </div>
                    </div>

                    {/* Модальная форма добавления задачи */}
                    {isOpen && (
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
                                <span
                                    className={`text-[10px] px-2 py-0.5 rounded bg-gray-500/10 text-gray-400 font-medium hidden sm:inline`}
                                >
                                    Esc для отмены
                                </span>
                            </div>

                            {/* Поле: Название */}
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

                            {/* Поле: Описание */}
                            <div className="flex flex-col gap-1.5">
                                <label
                                    className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                >
                                    Описание
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    placeholder="Добавьте контекст или технические детали..."
                                    rows={3}
                                    className={`w-full px-4 py-2.5 border rounded-xl text-xs sm:text-sm transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                                        darkMode
                                            ? "bg-[#0b0f19] border-gray-800 text-gray-100"
                                            : "bg-white border-gray-200 text-gray-900"
                                    }`}
                                />
                            </div>

                            {/* Блок параметров: Приоритет и Дедлайн */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Выбор приоритета */}
                                <div className="flex flex-col gap-1.5">
                                    <label
                                        className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                    >
                                        Приоритет
                                    </label>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setPriority("low")}
                                            className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                                                priority === "low"
                                                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-500 font-extrabold ring-1 ring-emerald-500/30"
                                                    : darkMode
                                                      ? "border-gray-800 text-gray-400 bg-gray-900/30 hover:border-gray-700"
                                                      : "border-gray-200 text-gray-500 bg-gray-50 hover:bg-gray-100"
                                            }`}
                                        >
                                            Низкий
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setPriority("medium")
                                            }
                                            className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                                                priority === "medium"
                                                    ? "bg-amber-500/10 border-amber-500 text-amber-500 font-extrabold ring-1 ring-amber-500/30"
                                                    : darkMode
                                                      ? "border-gray-800 text-gray-400 bg-gray-900/30 hover:border-gray-700"
                                                      : "border-gray-200 text-gray-500 bg-gray-50 hover:bg-gray-100"
                                            }`}
                                        >
                                            Средний
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPriority("high")}
                                            className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                                                priority === "high"
                                                    ? "bg-red-500/10 border-red-500 text-red-500 font-extrabold ring-1 ring-red-500/30"
                                                    : darkMode
                                                      ? "border-gray-800 text-gray-400 bg-gray-900/30 hover:border-gray-700"
                                                      : "border-gray-200 text-gray-500 bg-gray-50 hover:bg-gray-100"
                                            }`}
                                        >
                                            Высокий
                                        </button>
                                    </div>
                                </div>

                                {/* Выбор дедлайна */}
                                <div className="flex flex-col gap-1.5">
                                    <label
                                        className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-gray-500" : "text-gray-400"}`}
                                    >
                                        Дедлайн
                                    </label>
                                    <input
                                        type="date"
                                        value={dueDate}
                                        onChange={(e) =>
                                            setDueDate(e.target.value)
                                        }
                                        className={`w-full px-4 py-2 border rounded-xl text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                                            darkMode
                                                ? "bg-[#0b0f19] border-gray-800 text-gray-100"
                                                : "bg-white border-gray-200 text-gray-900"
                                        }`}
                                        style={{
                                            colorScheme: darkMode
                                                ? "dark"
                                                : "light",
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Кнопки управления формой */}
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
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
                    )}

                    {/* Табы мобильной версии */}
                    <div
                        className={`flex md:hidden p-1 rounded-xl border transition-colors duration-200 ${
                            darkMode
                                ? "bg-[#111c2e]/60 border-gray-800"
                                : "bg-gray-100 border-gray-200"
                        }`}
                    >
                        <button
                            onClick={() => setActiveTab("todo")}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                                activeTab === "todo"
                                    ? "bg-indigo-600 text-white shadow"
                                    : darkMode
                                      ? "text-gray-400"
                                      : "text-gray-600"
                            }`}
                        >
                            Сделать
                        </button>
                        <button
                            onClick={() => setActiveTab("in-progress")}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                                activeTab === "in-progress"
                                    ? "bg-amber-500 text-white shadow"
                                    : darkMode
                                      ? "text-gray-400"
                                      : "text-gray-600"
                            }`}
                        >
                            В работе
                        </button>
                        <button
                            onClick={() => setActiveTab("done")}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                                activeTab === "done"
                                    ? "bg-emerald-600 text-white shadow"
                                    : darkMode
                                      ? "text-gray-400"
                                      : "text-gray-600"
                            }`}
                        >
                            Готово
                        </button>
                    </div>

                    {/* Сетка колонок */}
                    <div className="flex flex-col md:flex-row gap-5 items-start w-full overflow-x-auto pb-4 scrollbar-thin">
                        <div
                            className={`w-full md:w-auto md:flex-1 md:block ${activeTab === "todo" ? "block" : "hidden"}`}
                        >
                            <Column title="Нужно сделать" status="todo" />
                        </div>
                        <div
                            className={`w-full md:w-auto md:flex-1 md:block ${activeTab === "in-progress" ? "block" : "hidden"}`}
                        >
                            <Column title="В работе" status="in-progress" />
                        </div>
                        <div
                            className={`w-full md:w-auto md:flex-1 md:block ${activeTab === "done" ? "block" : "hidden"}`}
                        >
                            <Column title="Готово" status="done" />
                        </div>
                    </div>
                </div>

                {/* СТРОГИЙ КОРПОРАТИВНЫЙ ФУТЕР */}
                <footer
                    className={`w-full mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium transition-colors duration-200 pb-4 ${darkMode ? "border-gray-800 text-gray-500" : "border-gray-200 text-gray-400"}`}
                >
                    <div className="flex items-center gap-4">
                        <span>© 2026 CoreCRM Inc.</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-emerald-500 font-semibold">
                            Enterprise SLA 99.9%
                        </span>
                    </div>
                    <div className="flex items-center gap-6 flex-wrap justify-center">
                        <span className="hover:text-indigo-500 cursor-pointer transition-colors">
                            Security Protocols
                        </span>
                        <span className="hover:text-indigo-500 cursor-pointer transition-colors">
                            API Docs
                        </span>
                        <span className="hover:text-indigo-500 cursor-pointer transition-colors">
                            Infrastructure
                        </span>
                    </div>
                </footer>
            </div>
        </DragDropContext>
    );
};
