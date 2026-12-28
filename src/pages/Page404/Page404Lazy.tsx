import React from 'react';
import { Loader } from '../../components/Loader/Loader';

const Page404 = React.lazy(() => import(/* webpackChunkName: "/404" */ './Page404'));

export const Page404Lazy: React.FC<any> = props => (
  <React.Suspense fallback={<Loader />}>
    <Page404 {...props} />
  </React.Suspense>
);
