import React, { forwardRef, InputHTMLAttributes } from 'react';

import styles from './Input.module.scss';
import clsx from 'clsx';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}
export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...rest }, ref) => {
  return (
    <div>
      <input type="text" ref={ref} className={clsx(styles.input, className)} {...rest} />
    </div>
  );
});
