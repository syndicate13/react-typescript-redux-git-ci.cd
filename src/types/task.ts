export enum TaskActionsTypes {
  TASK_ADD = 'TASK_ADD',
  TASK_TOGGLE = 'TASK_TOGGLE',
  TASK_REMOVE = 'TASK_REMOVE',
}

export interface TaskProps {
  id: string;
  text: string;
  completed: boolean;
}

export interface TaskState {
  tasks: TaskProps[];
}

interface ITaskAdd {
  type: TaskActionsTypes.TASK_ADD;
  payload: any[];
}

interface ITaskRemove {
  type: TaskActionsTypes.TASK_REMOVE;
  payload: string;
}

interface ITaskToggle {
  type: TaskActionsTypes.TASK_TOGGLE;
  payload: string;
}

export type TaskActions = ITaskAdd | ITaskRemove | ITaskToggle;
