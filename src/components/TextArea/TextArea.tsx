import React, { forwardRef, TextareaHTMLAttributes } from 'react';

import styles from './TextArea.module.scss';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const TextArea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ ...rest }, ref) => {
  return (
    <div>
      <textarea className={styles.textarea} ref={ref} {...rest} />
    </div>
  );
});
