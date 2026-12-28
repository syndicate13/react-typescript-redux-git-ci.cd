import React, { ReactNode } from 'react';

import { Header } from './container/Header/Header';

import styles from './Layout.module.scss';

interface ILayout {
  children: ReactNode;
}

export function Layout({ children }: ILayout) {
  return (
    <div className={styles.dimensionWrapper}>
      <Header />
      {children}
    </div>
  );
}
