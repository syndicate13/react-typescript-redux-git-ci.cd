import React from 'react';
import { Loader } from '../../components/Loader/Loader';

const Leaflet = React.lazy(() => import(/* webpackChunkName: "/leaflet" */ './Leaflet'));

export const LeafletLazy: React.FC<any> = props => (
  <React.Suspense fallback={<Loader />}>
    <Leaflet {...props} />
  </React.Suspense>
);
