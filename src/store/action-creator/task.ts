import { TaskActionsTypes, TaskProps } from '../../types/task';

export const addTaskAction = (task: TaskProps) => {
  return {
    type: TaskActionsTypes.TASK_ADD,
    payload: task,
  };
};

export const toggleTaskAction = (taskId: string) => {
  return {
    type: TaskActionsTypes.TASK_TOGGLE,
    payload: taskId,
  };
};

export const removeTaskAction = (taskId: string) => {
  return {
    type: TaskActionsTypes.TASK_REMOVE,
    payload: taskId,
  };
};
