import React from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

import styles from './Navigate.module.scss';

export interface INavigateItem {
  to: string;
  title: string;
  id: string;
}

interface INavigate {
  items: INavigateItem[];
}

export function Navigate({ items }: INavigate): JSX.Element {
  return (
    <nav className={styles.navigate}>
      {items.map((item: INavigateItem) => {
        const { title, to, id } = item;
        return (
          <NavLink
            to={to}
            key={id}
            className={({ isActive, isPending }) =>
              isPending
                ? 'pending'
                : isActive
                  ? clsx(styles.navigate__item, styles.navigate__item_active)
                  : clsx(styles.navigate__item)
            }
          >
            {title}
          </NavLink>
        );
      })}
    </nav>
  );
}
