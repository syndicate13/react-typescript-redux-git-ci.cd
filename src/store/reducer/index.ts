import { combineReducers } from 'redux';
import { userReducer } from './userReducer';
import { todoReducer } from './todoReducer';
import { taskReducer } from './taskReducer';

export const rootReducer = combineReducers({
  user: userReducer,
  todo: todoReducer,
  task: taskReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
