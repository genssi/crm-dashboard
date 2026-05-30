import React from "react";
import type { Task } from "../../../store/useTaskStore";

interface BoardMetricsProps {
    tasks: Task[];
    darkMode: boolean;
}

export const BoardMetrics: React.FC<BoardMetricsProps> = ({
    tasks,
    darkMode,
}) => {
    const totalTasks = tasks.length;
    const inProgressTasks = tasks.filter(
        (t) => t.status === "in-progress",
    ).length;
    const doneTasks = tasks.filter((t) => t.status === "done").length;
    const highPriorityTasks = tasks.filter(
        (t) => t.priority === "high" && t.status !== "done",
    ).length;
    const completionRate = totalTasks
        ? Math.round((doneTasks / totalTasks) * 100)
        : 0;

    const bgClass = darkMode
        ? "bg-[#111c2e] border-gray-800"
        : "bg-white border-gray-200";
    const textClass = darkMode ? "text-white" : "text-gray-900";

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
                className={`p-4 rounded-xl border transition-all duration-200 ${bgClass}`}
            >
                <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Всего задач
                </p>
                <p
                    className={`text-xl sm:text-2xl font-bold mt-1 ${textClass}`}
                >
                    {totalTasks}
                </p>
            </div>
            <div
                className={`p-4 rounded-xl border transition-all duration-200 ${bgClass}`}
            >
                <p className="text-[10px] uppercase font-bold tracking-wider text-amber-500">
                    В работе
                </p>
                <p
                    className={`text-xl sm:text-2xl font-bold mt-1 ${textClass}`}
                >
                    {inProgressTasks}
                </p>
            </div>
            <div
                className={`p-4 rounded-xl border transition-all duration-200 ${bgClass}`}
            >
                <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-500">
                    Прогресс
                </p>
                <p
                    className={`text-xl sm:text-2xl font-bold mt-1 ${textClass}`}
                >
                    {completionRate}%
                </p>
            </div>
            <div
                className={`p-4 rounded-xl border transition-all duration-200 ${bgClass}`}
            >
                <p className="text-[10px] uppercase font-bold tracking-wider text-red-500">
                    Критические
                </p>
                <p
                    className={`text-xl sm:text-2xl font-bold mt-1 ${textClass}`}
                >
                    {highPriorityTasks}
                </p>
            </div>
        </div>
    );
};
