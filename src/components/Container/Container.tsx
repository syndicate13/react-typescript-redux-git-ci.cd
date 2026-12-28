import React from 'react';
import clsx from 'clsx';

import styles from './Container.module.scss';

interface IContainer extends React.HTMLAttributes<HTMLDivElement> {}

export const Container: React.FC<IContainer> = ({ className, children, ...rest }) => (
  <div className={clsx(styles.root, className)} {...rest}>
    {children}
  </div>
);
