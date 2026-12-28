import React, { useEffect } from 'react';
import { Loader } from '../Loader/Loader';
import { useActions } from '../../hooks/useActions';
import { useTypedSelector } from '../../hooks/useTypedSelector';

import styles from './UserList.module.scss';

export const UserList: React.FC = () => {
  const { users, error, loading } = useTypedSelector(state => state.user);
  const { fetchUsers } = useActions();

  useEffect(
    () => {
      fetchUsers();
    },
    // eslint-disable-next-line
    [],
  );

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <h2 style={{ color: 'red' }}>{error}</h2>;
  }

  return (
    <div>
      <h2>Список пользователей</h2>
      <ul className={styles.listUsers}>
        {users.map(user => {
          return (
            <li key={user.id}>
              {user.id} - {user.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
