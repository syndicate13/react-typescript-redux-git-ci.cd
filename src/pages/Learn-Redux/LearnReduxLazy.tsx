import React from 'react';
import { Loader } from '../../components/Loader/Loader';

const LearnRedux = React.lazy(() => import(/* webpackChunkName: "/learn-redux" */ './LearnRedux'));

export const LearnReduxLazy: React.FC<any> = props => (
  <React.Suspense fallback={<Loader />}>
    <LearnRedux {...props} />
  </React.Suspense>
);
