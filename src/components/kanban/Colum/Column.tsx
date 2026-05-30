import React from "react";
import { TaskCard } from "../Task/TaskCard";
import { useTaskStore } from "../../../store/useTaskStore";
import { Droppable } from "@hello-pangea/dnd";

interface ColumnProps {
    title: string;
    status: "todo" | "in-progress" | "done";
}

export const Column: React.FC<ColumnProps> = ({ title, status }) => {
    const allTasks = useTaskStore((state) => state.tasks);
    const darkMode = useTaskStore((state) => state.darkMode);

    const tasks = allTasks.filter((task) => task.status === status);

    const lightStyles = {
        todo: { bg: "bg-gray-200/60", badge: "bg-gray-300 text-gray-800" },
        "in-progress": {
            bg: "bg-amber-100",
            badge: "bg-amber-200 text-amber-900",
        },
        done: {
            bg: "bg-emerald-100",
            badge: "bg-emerald-200 text-emerald-950",
        },
    };

    const darkStyles = {
        todo: { bg: "bg-[#121b2c]", badge: "bg-gray-800 text-gray-400" },
        "in-progress": {
            bg: "bg-amber-950/20",
            badge: "bg-amber-950/60 text-amber-400",
        },
        done: {
            bg: "bg-emerald-950/20",
            badge: "bg-emerald-950/60 text-emerald-400",
        },
    };

    const currentStyle = darkMode ? darkStyles[status] : lightStyles[status];

    return (
        /* ИЗМЕНИЛ: min-h-[250px] для аккуратного вида на мобилках, и md:min-h-[550px] для десктопа */
        <div
            className={`flex flex-col rounded-2xl p-4 border w-full md:min-w-[240px] md:flex-1 xl:min-w-[350px] xl:max-w-[350px] min-h-[250px] md:min-h-[550px] transition-all duration-200 ${currentStyle.bg} ${
                darkMode ? "border-gray-800" : "border-gray-200/60"
            }`}
        >
            {/* Шапка колонки */}
            <div className="flex items-center justify-between mb-4 px-1 shrink-0">
                <div className="flex items-center gap-2">
                    <span
                        className={`w-2.5 h-2.5 rounded-full ${status === "todo" ? "bg-gray-400" : status === "in-progress" ? "bg-amber-500" : "bg-emerald-500"}`}
                    />
                    <h3
                        className={`font-bold text-sm sm:text-base tracking-tight truncate ${darkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                        {title}
                    </h3>
                </div>
                <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full transition-colors duration-200 ${currentStyle.badge}`}
                >
                    {tasks.length}
                </span>
            </div>

            {/* Зона сброса карточек */}
            <Droppable droppableId={status}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`flex flex-col gap-3 overflow-y-auto max-h-[calc(100vh-320px)] md:max-h-[calc(100vh-280px)] pr-1 flex-1 rounded-xl transition-all duration-200 pb-4 min-h-[120px] ${
                            snapshot.isDraggingOver
                                ? darkMode
                                    ? "bg-indigo-500/5 border-2 border-dashed border-indigo-500/20 p-2"
                                    : "bg-indigo-50/50 border-2 border-dashed border-indigo-200/60 p-2"
                                : ""
                        }`}
                    >
                        {tasks.length === 0 ? (
                            <div
                                className={`flex flex-col items-center justify-center h-28 border-2 border-dashed rounded-xl transition-colors duration-200 shrink-0 ${
                                    darkMode
                                        ? "border-gray-800 bg-[#162235]/30"
                                        : "border-gray-200/60 bg-white/50"
                                }`}
                            >
                                <span className="text-gray-400 text-sm font-medium">
                                    Нет задач
                                </span>
                            </div>
                        ) : (
                            tasks.map((task, index) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    index={index}
                                />
                            ))
                        )}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};
