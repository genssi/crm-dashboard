import React from "react";
import { TaskCard } from "./TaskCard";
import { useTaskStore } from "../../store/useTaskStore";
import { useShallow } from "zustand/shallow";

interface ColumnProps {
    title: string;
    status: "todo" | "in-progress" | "done";
}

export const Column: React.FC<ColumnProps> = ({ title, status }) => {
    const tasks = useTaskStore(
        useShallow((state) => state.tasks.filter((task) => task.status === status))
    );

    const statusStyles = {
        todo: {
            bg: "bg-gray-200/60",
            text: "text-gray-700",
            badge: "bg-gray-300 text-gray-800",
        },
        "in-progress": {
            bg: "bg-amber-100",
            text: "text-amber-800",
            badge: "bg-amber-200 text-amber-900",
        },
        done: {
            bg: "bg-emerald-100",
            text: "text-emerald-800",
            badge: "bg-emerald-200 text-emerald-950",
        },
    };

    return (
        <div className="flex flex-col bg-gray-50/50 rounded-2xl p-4 border border-gray-200/60 min-w-[300px] flex-1 min-h-[500px]">
            {/* Шапка колонки */}
            <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                    <span
                        className={`w-2.5 h-2.5 rounded-full ${status === "todo" ? "bg-gray-400" : status === "in-progress" ? "bg-amber-500" : "bg-emerald-500"}`}
                    />
                    <h3 className="font-bold text-gray-700 text-base">
                        {title}
                    </h3>
                </div>
                <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusStyles[status].badge}`}
                >
                    {tasks.length}
                </span>
            </div>

            {/* Список карточек */}
            <div className="flex flex-col gap-3 overflow-y-auto max-h-[calc(100vh-280px)] pr-1">
                {tasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 px-4 border-2 border-dashed border-gray-200 rounded-xl bg-white/50">
                        <span className="text-gray-400 text-sm font-medium">
                            Нет задач
                        </span>
                    </div>
                ) : (
                    tasks.map((task) => <TaskCard key={task.id} task={task} />)
                )}
            </div>
        </div>
    );
};
