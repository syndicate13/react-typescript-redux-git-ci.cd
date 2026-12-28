import React from 'react';
import { Loader } from '../../components/Loader/Loader';

const Home = React.lazy(() => import(/* webpackChunkName: "/" */ './Home'));

export const HomeLazy: React.FC<any> = props => (
  <React.Suspense fallback={<Loader />}>
    <Home {...props} />
  </React.Suspense>
);
