import React from "react";
import { useTaskStore } from "../../../store/useTaskStore";
import type { Task } from "../../../store/useTaskStore";
import { Draggable } from "@hello-pangea/dnd";

interface TaskCardProps {
    task: Task;
    index: number;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, index }) => {
    const deleteTask = useTaskStore((state) => state.deleteTask);
    const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);
    const darkMode = useTaskStore((state) => state.darkMode);

    // хелпер для рендеринга стилей приоритета
    const getPriorityStyles = (priority: "low" | "medium" | "high") => {
        const styles = {
            low: darkMode
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : "bg-emerald-50 text-emerald-700 border-emerald-200",
            medium: darkMode
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                : "bg-amber-50 text-amber-700 border-amber-200",
            high: darkMode
                ? "bg-red-500/10 text-red-400 border-red-500/20"
                : "bg-red-50 text-red-700 border-red-200",
        };
        const labels = { low: "Низкий", medium: "Средний", high: "Высокий" };
        return { className: styles[priority], label: labels[priority] };
    };

    // хелпер для красивого форматирования даты дедлайна
    const formatDate = (dateString?: string) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return null;

        return date.toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "short",
        });
    };

    const priorityInfo = getPriorityStyles(task.priority);
    const formattedDate = formatDate(task.dueDate);

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`group relative p-4 sm:p-5 rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 flex flex-col gap-3 ${
                        darkMode
                            ? "bg-[#151f32] border-gray-800/80 text-gray-100"
                            : "bg-white border-gray-200/80 text-gray-900"
                    } ${
                        snapshot.isDragging
                            ? "shadow-xl ring-2 ring-indigo-500/30 border-indigo-500"
                            : ""
                    }`}
                >
                    {/* верхняя строка: приоритет + иконка перетаскивания */}
                    <div className="flex items-center justify-between gap-2">
                        <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${priorityInfo.className}`}
                        >
                            {priorityInfo.label}
                        </span>

                        <div className="hidden lg:block text-gray-400 cursor-grab active:cursor-grabbing hover:text-gray-600 transition-colors">
                            <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M7 2a1 1 0 100 2h1a1 1 0 100-2H7zm0 6a1 1 0 100 2h1a1 1 0 100-2H7zm0 6a1 1 0 100 2h1a1 1 0 100-2H7zM12 2a1 1 0 100 2h1a1 1 0 100-2h-1zm0 6a1 1 0 100 2h1a1 1 0 100-2h-1zm0 6a1 1 0 100 2h1a1 1 0 100-2h-1z" />
                            </svg>
                        </div>
                    </div>

                    {/* заголовок задачи */}
                    <div className="flex items-start justify-between gap-2">
                        <h4
                            className={`font-semibold text-sm sm:text-base leading-snug break-words ${darkMode ? "text-gray-100" : "text-gray-800"}`}
                        >
                            {task.title}
                        </h4>
                    </div>

                    {/* описание */}
                    {task.description && (
                        <p
                            className={`text-xs sm:text-sm leading-relaxed line-clamp-3 break-words ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            {task.description}
                        </p>
                    )}

                    {/* дедлайн: выводим блок с иконкой если дата существует */}
                    {formattedDate && (
                        <div
                            className={`flex items-center gap-1.5 text-xs font-medium w-fit px-2 py-1 rounded-lg ${
                                darkMode
                                    ? "bg-gray-900/40 text-gray-400"
                                    : "bg-gray-50 text-gray-500"
                            }`}
                        >
                            <svg
                                className="w-3.5 h-3.5 shrink-0"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                                />
                            </svg>
                            <span>до {formattedDate}</span>
                        </div>
                    )}

                    {/* нижняя линия разметки и кнопки действий */}
                    <div
                        className={`mt-1 pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${darkMode ? "border-gray-800/60" : "border-gray-100"}`}
                    >
                        <span className="text-[10px] sm:text-xs text-gray-400 font-medium">
                            ID: {task.id.slice(0, 6)}
                        </span>

                        {/* Кнопки действий */}
                        <div className="flex items-center justify-end gap-1 sm:gap-1.5 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-150">
                            {/* Кнопка "Назад" */}
                            {task.status !== "todo" && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        updateTaskStatus(
                                            task.id,
                                            task.status === "done"
                                                ? "in-progress"
                                                : "todo",
                                        );
                                    }}
                                    className={`p-1.5 rounded-lg border text-xs font-medium transition-colors ${
                                        darkMode
                                            ? "border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700"
                                            : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                                    }`}
                                >
                                    ←
                                </button>
                            )}

                            {/* Кнопка удаления */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteTask(task.id);
                                }}
                                className={`flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                                    darkMode
                                        ? "text-red-400 bg-red-950/20 hover:bg-red-900/30"
                                        : "text-red-600 bg-red-50 hover:bg-red-100"
                                }`}
                            >
                                Удалить
                            </button>

                            {/* Кнопка "Вперед" */}
                            {task.status !== "done" && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        updateTaskStatus(
                                            task.id,
                                            task.status === "todo"
                                                ? "in-progress"
                                                : "done",
                                        );
                                    }}
                                    className={`text-[11px] sm:text-xs font-semibold px-2 sm:px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                                        darkMode
                                            ? "text-indigo-400 bg-indigo-950/20 hover:bg-indigo-900/30"
                                            : "text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
                                    }`}
                                >
                                    {task.status === "todo"
                                        ? "В работу →"
                                        : "Готово ✓"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </Draggable>
    );
};
