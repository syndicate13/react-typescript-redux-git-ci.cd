import React from 'react';

import styles from './Search.module.scss';

interface ISearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'css'> {
  value: string;
  placeholder?: string;
  type: string;
}

export function Search({ value, type, ...rest }: ISearchProps) {
  return (
    <form className={styles.search}>
      <input value={value} type={type} className={styles.search__input} {...rest} />
    </form>
  );
}
