import React from 'react';
import { useTypedSelector } from '../../hooks/useTypedSelector';

import { TaskItem } from './TaskItem';

import styles from './TaskList.module.scss';

// todos,
export const TaskList = () => {
  const { tasks } = useTypedSelector(state => state.task);

  return (
    <div className={styles.todoWrapper}>
      <div className={styles.taskList}>
        {tasks.length ? (
          tasks.map((task: any) => {
            return <TaskItem key={task.id} {...task} />;
          })
        ) : (
          <h2>Нет записей в задачах</h2>
        )}
      </div>
    </div>
  );
};
