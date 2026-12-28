import React, { useEffect } from 'react';
import clsx from 'clsx';
import { Loader } from '../Loader/Loader';
import { useActions } from '../../hooks/useActions';
import { useTypedSelector } from '../../hooks/useTypedSelector';

import styles from './TodoList.module.scss';

export const TodoList: React.FC = () => {
  const { todos, error, loading, limit, page } = useTypedSelector(state => state.todo);
  const { fetchTodos, setTodoPage } = useActions();
  const pages = [1, 2, 3, 4, 5];

  useEffect(
    () => {
      fetchTodos(page, limit);
    },
    // eslint-disable-next-line
    [page, limit],
  );

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <h2 style={{ color: 'red' }}>{error}</h2>;
  }
  return (
    <div>
      <h2>Список дел</h2>
      <ul className={styles.listUsers}>
        {todos.map(todo => {
          return (
            <li key={todo.id}>
              {todo.id} - {todo.title}
            </li>
          );
        })}
      </ul>
      <div className={styles.pagination}>
        {pages.map(p => (
          <div
            onClick={() => setTodoPage(p)}
            className={clsx(styles.pagination__item, p === page && styles.pagination__item_active)}
            key={p}
          >
            {p}
          </div>
        ))}
      </div>
    </div>
  );
};
