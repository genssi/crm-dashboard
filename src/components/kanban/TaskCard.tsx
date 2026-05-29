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

  const nextStatus = task.status === 'todo' ? 'in-progress' : 'done';

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group relative bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all duration-200 ease-in-out flex flex-col gap-3 selection:bg-transparent ${
            snapshot.isDragging ? 'shadow-xl ring-2 ring-indigo-500/30 border-indigo-500 bg-indigo-50/10' : ''
          }`}
        >
          {/* Шапка карточки */}
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-gray-800 text-base leading-snug break-words">
              {task.title}
            </h4>
            <button
              onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-all duration-150"
              title="Удалить задачу"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          {/* Описание задачи */}
          {task.description && (
            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 break-words">
              {task.description}
            </p>
          )}

          {/* Футер карточки */}
          <div className="mt-2 pt-3 border-t border-gray-100 flex items-center justify-between h-8">
            <span className="text-xs text-gray-400 font-medium">
              ID: {task.id.slice(0, 6)}...
            </span>
            
            {/* Контейнер для кнопок управления. По умолчанию они скрыты */}
            <div className="flex items-center gap-2 transition-all duration-150">
              {task.status !== 'done' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Останавливаем всплытие события, чтобы dnd не сходил с ума
                    updateTaskStatus(task.id, nextStatus);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1.5 rounded-lg transition-all duration-150"
                >
                  {task.status === 'todo' ? 'В работу →' : 'Готово ✓'}
                </button>
              )}

              {/* Иконка перетаскивания */}
              <div className="group-hover:hidden text-gray-400">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M7 2a1 1 0 100 2h1a1 1 0 100-2H7zm0 6a1 1 0 100 2h1a1 1 0 100-2H7zm0 6a1 1 0 100 2h1a1 1 0 100-2H7zM12 2a1 1 0 100 2h1a1 1 0 100-2h-1zm0 6a1 1 0 100 2h1a1 1 0 100-2h-1zm0 6a1 1 0 100 2h1a1 1 0 100-2h-1z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};