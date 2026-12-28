import React from 'react';
import { Container } from '../../components/Container/Container';
import { INavigateItem, Navigate } from '../../components/Navigate/Navigate';

import styles from './Header.module.scss';

const navLinks: INavigateItem[] = [
  { to: '/', title: 'Главная', id: 'home-page' },
  { to: '/redux', title: 'Redux', id: 'redux' },
  { to: '/interview', title: 'Todos на redux', id: 'interview' },
  { to: '/leaflet', title: 'Карты Leaflet', id: 'leaflet' },
  { to: '/learn-redux', title: 'Упражнения с React Redux', id: 'learn-redux' },
  { to: '/type-script', title: 'Задачи с собеседований + TS', id: 'type-script' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.header__container}>
        <Navigate items={navLinks} />
      </Container>
    </header>
  );
}
