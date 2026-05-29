import React from "react";
import { useTaskStore } from "../../store/useTaskStore";
import type { Task } from "../../store/useTaskStore";
import { Draggable } from "@hello-pangea/dnd";

interface TaskCardProps {
    task: Task;
    index: number;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, index }) => {
    const deleteTask = useTaskStore((state) => state.deleteTask);
    const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);
    const darkMode = useTaskStore((state) => state.darkMode); // Подключаем тему

    const nextStatus = task.status === "todo" ? "in-progress" : "done";

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`group relative p-5 rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 ease-in-out flex flex-col gap-3 selection:bg-transparent ${
                        darkMode
                            ? "bg-[#151f32] border-gray-800/80 text-gray-100"
                            : "bg-white border-gray-200/80 text-gray-900"
                    } ${
                        snapshot.isDragging
                            ? darkMode
                                ? "shadow-xl ring-2 ring-indigo-500/30 border-indigo-500 bg-indigo-950/20"
                                : "shadow-xl ring-2 ring-indigo-500/30 border-indigo-500 bg-indigo-50/10"
                            : ""
                    }`}
                >
                    {/* Шапка карточки */}
                    <div className="flex items-start justify-between gap-2">
                        <h4
                            className={`font-semibold text-base leading-snug break-words ${darkMode ? "text-gray-100" : "text-gray-800"}`}
                        >
                            {task.title}
                        </h4>
                        <div className="text-gray-400 cursor-grab active:cursor-grabbing hover:text-gray-600 transition-colors pt-0.5">
                            <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M7 2a1 1 0 100 2h1a1 1 0 100-2H7zm0 6a1 1 0 100 2h1a1 1 0 100-2H7zm0 6a1 1 0 100 2h1a1 1 0 100-2H7zM12 2a1 1 0 100 2h1a1 1 0 100-2h-1zm0 6a1 1 0 100 2h1a1 1 0 100-2h-1zm0 6a1 1 0 100 2h1a1 1 0 100-2h-1z" />
                            </svg>
                        </div>
                    </div>

                    {/* Описание */}
                    {task.description && (
                        <p
                            className={`text-sm leading-relaxed line-clamp-3 break-words ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                        >
                            {task.description}
                        </p>
                    )}

                    {/* Футер карточки */}
                    <div
                        className={`mt-2 pt-3 border-t flex items-center justify-between min-h-8 ${darkMode ? "border-gray-800/60" : "border-gray-100"}`}
                    >
                        <span className="text-xs text-gray-400 font-medium">
                            ID: {task.id.slice(0, 6)}...
                        </span>

                        <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 transition-all duration-150">
                            {/* Кнопка удаления */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteTask(task.id);
                                }}
                                className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all duration-150 ${
                                    darkMode
                                        ? "text-red-400 bg-red-950/20 hover:bg-red-900/30"
                                        : "text-red-600 bg-red-50 hover:bg-red-100"
                                }`}
                            >
                                <svg
                                    className="w-3.5 h-3.5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                </svg>
                                Удалить
                            </button>

                            {/* Кнопка смены статуса */}
                            {task.status !== "done" && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        updateTaskStatus(task.id, nextStatus);
                                    }}
                                    className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all duration-150 ${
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
