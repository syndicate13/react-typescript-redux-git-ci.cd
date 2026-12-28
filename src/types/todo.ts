interface ITodosProps {
  id: number;
  title: string;
}

export interface TodoState {
  error: null | string;
  loading: boolean;
  todos: ITodosProps[];
  page: number;
  limit: number;
}

export enum TodoActionsTypes {
  FETCH_TODOS = 'FETCH_TODOS',
  FETCH_TODOS_SUCCESS = 'FETCH_TODOS_SUCCESS',
  FETCH_TODOS_ERROR = 'FETCH_TODOS_ERROR',
  SET_TODO_PAGE = 'SET_TODO_PAGE',
}

interface FetchTodoActions {
  type: TodoActionsTypes.FETCH_TODOS;
}

interface FetchTodoSuccessActions {
  type: TodoActionsTypes.FETCH_TODOS_SUCCESS;
  payload: any[];
}

interface FetchTodoErrorActions {
  type: TodoActionsTypes.FETCH_TODOS_ERROR;
  payload: string;
}

interface SetTodoPages {
  type: TodoActionsTypes.SET_TODO_PAGE;
  payload: number;
}

export type TodoActions = FetchTodoActions | FetchTodoSuccessActions | FetchTodoErrorActions | SetTodoPages;
