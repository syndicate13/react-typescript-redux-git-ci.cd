import { NavLink } from 'react-router-dom';

import { Container } from '../../components/Container/Container';
// import { Map } from './Tasks/Map';
// import { Set } from './Tasks/Set';
// import { Promises } from './Tasks/Promises';
// import { AsyncAwait } from './Tasks/AsyncAwait';
// import { Objects } from './Tasks/Objects';
// import { TypeScript } from './Tasks/TypeScript';
// import { useToggle } from '../../hooks/useToggle';
import { TestComponent } from './Tasks/TestComponent';

import styles from './ExampleTasks.module.scss';

export function ExampleTasks() {
  // const [toggle, isOpen] = useToggle(false);

  return (
    <Container>
      <nav className={styles.nav}>
        <NavLink className={styles.link} to="/type-script/todos">
          Список задач с фильтром
        </NavLink>
        <NavLink className={styles.link} to="/type-script/search">
          Поиск
        </NavLink>
        <NavLink className={styles.link} to="/type-script/react-form">
          Форма на чистом React без валидации
        </NavLink>
        <NavLink className={styles.link} to="/type-script/rest-api">
          REST API + React Hook Form
        </NavLink>
      </nav>
      <h1>Также здесь происходит работа в консоли</h1>
      {/*<button onClick={isOpen}>{toggle ? 'Да' : 'Нет'}</button>*/}
      {/*<Map />*/}
      {/*<Set />*/}
      {/*<Promises />*/}
      {/*<AsyncAwait />*/}
      {/*<Objects />*/}
      {/*<TypeScript />*/}
      <TestComponent />
    </Container>
  );
}
