import React, { AnchorHTMLAttributes } from 'react';
import { Link as RouterLink } from 'react-router-dom';

// import { currentLocale, defaultLocale } from '../../lib/core/i18n';

export interface ILinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'css'> {
  to: string;
}

export const Link = React.forwardRef<HTMLAnchorElement, ILinkProps>(function Link(props, ref) {
  // const prefix = currentLocale() === defaultLocale() ? '' : `/${currentLocale()}`;

  const { to, children, ...rest } = props;

  return /^(https?:\/\/|tel:|mailto:)/.test(to) ? (
    <a href={to} {...rest} target="_blank" rel="nofollow noopener noreferrer">
      {children}
    </a>
  ) : (
    //${prefix}
    <RouterLink to={`${to}`} {...rest} ref={ref} />
  );
});
