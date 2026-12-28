import React from 'react';

import { Container } from '../../components/Container/Container';
import { UserList } from '../../components/UserList/UserList';
import { TodoList } from '../../components/TodoList/TodoList';

function Redux() {
  return (
    <Container>
      <h1>React Redux TS</h1>
      <TodoList />
      <UserList />
    </Container>
  );
}

export default Redux;
