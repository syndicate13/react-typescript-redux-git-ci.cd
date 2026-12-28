import React from 'react';
import { Container } from '../../components/Container/Container';
import { TaskList } from '../../components/TaskList/TaskList';
import { AddTask } from '../../components/AddTask/AddTask';

export interface ITask {
  id: string;
  text: string;
  completed: boolean;
}

function Interview() {
  return (
    <Container>
      <h1>Собеседования</h1>
      <TaskList />
      <br />
      <AddTask />
    </Container>
  );
}

export default Interview;
