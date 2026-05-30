import React, { useState, useEffect } from "react";
import { Column } from "../Colum/Column";
import { BoardMetrics } from "./BoardMetrics";
import { TaskForm } from "../Task/TaskForm";
import { BoardFooter } from "./BoardFooter";
import { useTaskStore } from "../../../store/useTaskStore";
import { DragDropContext } from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";

type ModalTab = "security" | "api" | "infrastructure" | null;

export const Board: React.FC = () => {
    const tasks = useTaskStore((state) => state.tasks);
    const darkMode = useTaskStore((state) => state.darkMode);
    const addTask = useTaskStore((state) => state.addTask);
    const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);

    const [isOpen, setIsOpen] = useState(false);
    const [activeModalTab, setActiveModalTab] = useState<ModalTab>(null);
    const [activeTab, setActiveTab] = useState<"todo" | "in-progress" | "done">(
        "todo",
    );

    // Закрытие окон по нажатию на клавишу escape
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false);
                setActiveModalTab(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const handleDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;
        if (!destination) return;
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        )
            return;

        updateTaskStatus(
            draggableId,
            destination.droppableId as "todo" | "in-progress" | "done",
        );
    };

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex flex-col gap-6 min-h-[calc(100vh-80px)] justify-between">
                <div className="flex flex-col gap-6 w-full">
                    {/* Хедер доски */}
                    <div
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-5 transition-colors duration-200 ${darkMode ? "border-gray-800" : "border-gray-200"}`}
                    >
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2
                                    className={`text-lg sm:text-xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}
                                >
                                    Рабочее пространство
                                </h2>
                                <span
                                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border font-bold ${darkMode ? "bg-gray-900/60 border-gray-800 text-indigo-400" : "bg-gray-50 border-gray-200 text-indigo-600"}`}
                                >
                                    v1.0.1-stable
                                </span>
                            </div>
                            <p
                                className={`text-xs sm:text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                            >
                                Управляйте коммерческими задачами и проектами в
                                реальном времени
                            </p>
                        </div>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 shadow-sm active:scale-95 w-full sm:w-auto"
                        >
                            Создать задачу
                        </button>
                    </div>

                    <BoardMetrics tasks={tasks} darkMode={darkMode} />

                    <TaskForm
                        isOpen={isOpen}
                        onClose={() => setIsOpen(false)}
                        onSubmit={(title, desc, priority, date) => {
                            addTask(title, desc, priority, date);
                            setIsOpen(false);
                        }}
                        darkMode={darkMode}
                    />

                    {/* Табы мобильной версии */}
                    <div
                        className={`flex md:hidden p-1 rounded-xl border transition-colors duration-200 ${darkMode ? "bg-[#111c2e]/60 border-gray-800" : "bg-gray-100 border-gray-200"}`}
                    >
                        {(["todo", "in-progress", "done"] as const).map(
                            (tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                                        activeTab === tab
                                            ? `${tab === "todo" ? "bg-indigo-600" : tab === "in-progress" ? "bg-amber-500" : "bg-emerald-600"} text-white shadow`
                                            : darkMode
                                              ? "text-gray-400"
                                              : "text-gray-600"
                                    }`}
                                >
                                    {tab === "todo"
                                        ? "Сделать"
                                        : tab === "in-progress"
                                          ? "В работе"
                                          : "Готово"}
                                </button>
                            ),
                        )}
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
                <BoardFooter
                    activeModalTab={activeModalTab}
                    setActiveModalTab={setActiveModalTab}
                    darkMode={darkMode}
                />
            </div>
        </DragDropContext>
    );
};
