import React, { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import { Input } from '../../../../components/Input/Input';
import { Button } from '../../../../components/Button/Button';
import { Checkbox } from '../../../../components/Checkbox/Checkbox';
import { Container } from '../../../../components/Container/Container';

interface ITodo {
  id: string;
  text: string;
  completed: boolean;
}

type TFilter = 'all' | 'active' | 'completed';

export function ToDo() {
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [textTodo, setTextTodo] = useState<string>('');
  const [filter, setFilter] = useState<TFilter>('all');

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setTextTodo(e.target.value);
  };

  const submitForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTodos([...todos, { id: Date.now().toString(), text: textTodo, completed: false }]);
    setTextTodo('');
  };

  const handleCheckbox = (id: string) => {
    setTodos(prevTodos => prevTodos.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const deleteTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const handleSelect = (e: ChangeEvent<HTMLSelectElement>) => {
    setFilter(e.target.value as TFilter);
  };

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter(todo => !todo.completed);
    if (filter === 'completed') return todos.filter(todo => todo.completed);
    return todos;
  }, [filter, todos]);

  const isDisabled = textTodo.length < 1 || textTodo.trim() === '';

  return (
    <Container>
      <form onSubmit={submitForm}>
        <h4>Создание списка задач</h4>
        <Input value={textTodo} onChange={handleInput} placeholder="Создать задачу" />
        <br />
        <Button disabled={isDisabled} type="submit">
          Добавить
        </Button>
      </form>

      <div>
        <h4>Сортировка</h4>
        <select name="sortSSelect" onChange={handleSelect}>
          <option value="all">all</option>
          <option value="active">Активные</option>
          <option value="completed">Выполненные</option>
        </select>
      </div>

      <br />
      <br />

      {filteredTodos && (
        <ol style={{ display: 'grid', gap: '10px', padding: 0 }}>
          {filteredTodos.map(todo => {
            return (
              <li key={todo.id} style={todo.completed ? { background: 'aqua' } : { background: 'transparent' }}>
                <Button size="small" color="dark" onClick={() => deleteTodo(todo.id)}>
                  Удалить
                </Button>
                <Checkbox checked={todo.completed} id={todo.id} onChange={() => handleCheckbox(todo.id)} />- {todo.text}
              </li>
            );
          })}
        </ol>
      )}
    </Container>
  );
}
