import React from 'react';
import { Loader } from '../../components/Loader/Loader';

const Interview = React.lazy(() => import(/* webpackChunkName: "/interview" */ './Interview'));

export const InterviewLazy: React.FC<any> = props => (
  <React.Suspense fallback={<Loader />}>
    <Interview {...props} />
  </React.Suspense>
);
