import React from 'react';
import clsx from 'clsx';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { TaskProps } from '../../types/task';
import { useActions } from '../../hooks/useActions';

import styles from './TaskList.module.scss';

interface ITodoItem extends TaskProps {
  handleCheckbox: (id: string) => void;
}

export const TaskItem = ({ id, text, completed }: ITodoItem) => {
  const { removeTaskAction, toggleTaskAction } = useActions();

  const removeTodo = (id: string) => {
    removeTaskAction(id);
  };

  const handleCheckbox = (todoId: string): void => {
    toggleTaskAction(todoId);
  };

  return (
    <div className={styles.taskList__item}>
      <label htmlFor={id} className={styles.taskList__itemInner}>
        <Checkbox checked={completed} id={id} onChange={() => handleCheckbox(id)} />
        <span className={clsx(completed && styles.textCrossLine)}>{text}</span>
      </label>
      <Button onClick={() => removeTodo(id)} color="dark" size="smallest">
        &times;
      </Button>
    </div>
  );
};
