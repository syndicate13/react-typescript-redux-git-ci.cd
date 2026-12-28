import React from 'react';
import { Loader } from '../../components/Loader/Loader';

const Redux = React.lazy(() => import(/* webpackChunkName: "/redux" */ './Redux'));

export const ReduxLazy: React.FC<any> = props => (
  <React.Suspense fallback={<Loader />}>
    <Redux {...props} />
  </React.Suspense>
);
