import React, { useEffect, useState } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import { useDebounce } from '../../hooks/useDebounce';
import { useActions } from '../../hooks/useActions';

export const AddTask = () => {
  const [value, setTValue] = useState<string>('');
  const [disabled, setDisabled] = useState<boolean>(false);
  const debounceVal = useDebounce(value, 200);
  const { addTaskAction } = useActions();

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setTValue(e.target.value);
  };

  useEffect(() => {
    if (debounceVal === '') {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [debounceVal]);

  const addTask = (): any | undefined => {
    if (debounceVal === '') {
      return;
    }
    addTaskAction({
      id: Date.now().toString(),
      text: debounceVal,
      completed: false,
    });
    setTValue('');
  };

  const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input value={value} onChange={handleChangeInput} placeholder="Введите название задания" />
      <br />
      <Button disabled={disabled} type="submit" fullSize onClick={() => addTask()}>
        Добавить
      </Button>
    </form>
  );
};
