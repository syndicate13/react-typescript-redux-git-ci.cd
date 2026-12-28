import { TaskActions, TaskActionsTypes, TaskState } from '../../types/task';

const initialState: TaskState = {
  tasks: [],
};

export const taskReducer = (state = initialState, action: TaskActions): TaskState => {
  switch (action.type) {
    case TaskActionsTypes.TASK_ADD:
      // eslint-disable-next-line
      return <TaskState>{ ...state, tasks: [...state.tasks, action.payload] };
    case TaskActionsTypes.TASK_REMOVE:
      return {
        ...state,
        tasks: state.tasks.filter(task => {
          return task.id !== action.payload;
        }),
      };
    case TaskActionsTypes.TASK_TOGGLE:
      return {
        ...state,
        tasks: state.tasks.map(task => {
          if (task.id !== action.payload) {
            return task;
          }
          return {
            ...task,
            completed: !task.completed,
          };
        }),
      };
    default:
      return state;
  }
};
