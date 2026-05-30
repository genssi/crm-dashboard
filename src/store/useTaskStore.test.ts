import { describe, it, expect, beforeEach } from "vitest";
import { useTaskStore } from "./useTaskStore";

describe("useTaskStore", () => {
    beforeEach(() => {
        useTaskStore.setState({ tasks: [] });
    });

    it("должен успешно добавлять новую задачу", () => {
        const { addTask } = useTaskStore.getState();

        addTask("Тестовая задача", "Описание тестовой задачи", "medium");

        const { tasks } = useTaskStore.getState();
        expect(tasks).toHaveLength(1);
        expect(tasks[0].title).toBe("Тестовая задача");
        expect(tasks[0].status).toBe("todo");
    });

    it("должен успешно удалять задачу по её ID", () => {
        const { addTask, deleteTask } = useTaskStore.getState();

        addTask("Задача для удаления", "Будет удалена", "medium");
        let state = useTaskStore.getState();
        const taskId = state.tasks[0].id;

        deleteTask(taskId);

        state = useTaskStore.getState();
        expect(state.tasks).toHaveLength(0);
    });

    it("должен изменять статус задачи", () => {
        const { addTask, updateTaskStatus } = useTaskStore.getState();

        addTask("Задача для смены статуса", "Описание", "medium");
        let state = useTaskStore.getState();
        const taskId = state.tasks[0].id;

        updateTaskStatus(taskId, "in-progress");

        state = useTaskStore.getState();
        expect(state.tasks[0].status).toBe("in-progress");
    });
});
