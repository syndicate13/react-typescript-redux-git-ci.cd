import React, { FC, ForwardedRef, forwardRef, HTMLAttributes, ReactNode, RefObject } from 'react';
import clsx from 'clsx';

import { Link } from '../Link/Link';

import styles from './Button.module.scss';

export type TButtonSize = 'smallest' | 'small' | 'medium' | 'large' | 'largest';

enum ButtonContentMode {
  WithIcon = 'with-icon',
  IconOnly = 'icon-only',
}

export interface IButtonProps extends Omit<HTMLAttributes<HTMLButtonElement | HTMLAnchorElement>, 'css'> {
  href?: string; // The URL to link to when the button is clicked. If defined, an a element will be used as the root node.
  type?: 'button' | 'submit'; // A type of the button
  color?: 'default' | 'light' | 'dark' | 'loyalty'; // The main button color
  size?: TButtonSize; // The size of the component.
  variant?: 'contained' | 'outlined' | 'text'; //  The variant to use.
  fullSize?: boolean; // If true, the button will take up the full width of its container
  disabled?: boolean; // If true, the component is disabled.
  isDisabledLight?: boolean; // If true, a background of the disabled component is light, otherwise it's dark
  children?: ReactNode; //  The content of the component.
  className?: string; // Override or extend the styles applied to the component.
  icon?: FC<any>; // The icon to display.
  isIconEnd?: boolean; // If true, the icon will be placed at the end of the button
  alignment?: 'center' | 'left' | 'right'; // Alignment of the content inside the button
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, IButtonProps>(
  ({ children, icon: Icon, ...rest }, ref) => {
    return (
      <ButtonInner
        {...rest}
        contentMode={Icon && (children ? ButtonContentMode.WithIcon : ButtonContentMode.IconOnly)}
        forwardedRef={ref}
        aria-label="Button"
      >
        {Icon && <Icon className={styles.icon} />}
        {children}
      </ButtonInner>
    );
  },
);

const ButtonInner = ({
  type = 'button',
  color = 'default',
  size = 'medium',
  variant = 'contained',
  fullSize = false,
  disabled = false,
  isDisabledLight = false,
  isIconEnd = false,
  alignment = 'center',
  href,
  className,
  contentMode,
  forwardedRef,
  ...props
}: Omit<IButtonProps, 'icon'> & {
  contentMode?: ButtonContentMode;
  forwardedRef: ForwardedRef<HTMLButtonElement | HTMLAnchorElement>;
}): JSX.Element => {
  const classNameStyles = clsx(
    styles.root,
    {
      [styles[`root_color_${color}`]]: true,
      [styles[`root_size_${size}`]]: size,
      [styles[`root_variant_${variant}`]]: true,
      [styles['root_fullSize']]: fullSize,
      [styles[`root_disabled`]]: disabled,
      [styles[`root_disabled_light`]]: disabled && isDisabledLight,
      [styles[`root_withIcon`]]: contentMode === ButtonContentMode.WithIcon,
      [styles[`root_iconOnly`]]: contentMode === ButtonContentMode.IconOnly,
      [styles[`root_iconEnd`]]: isIconEnd,
      [styles[`root_alignment_${alignment}`]]: true,
    },
    className,
  );

  return href ? (
    <Link {...props} to={href} className={classNameStyles} ref={forwardedRef as RefObject<HTMLAnchorElement>} />
  ) : (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={classNameStyles}
      ref={forwardedRef as RefObject<HTMLButtonElement>}
    />
  );
};
