import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Layout } from './Layout';

// import { HomeLazy } from './pages/Home/HomeLazy';
// import { Page404Lazy } from './pages/Page404/Page404Lazy';
// import { InterviewLazy } from './pages/Interview/InterviewLazy';
// import { LeafletLazy } from './pages/Leaflet/LeafletLazy';

import HomeLazy from './pages/Home/Home';
import ReduxLazy from './pages/Redux/Redux';
import InterviewLazy from './pages/Interview/Interview';
import Leaflet from './pages/Leaflet/Leaflet';
import LearnRedux from './pages/Learn-Redux/LearnRedux';
import { Page404Lazy } from './pages/Page404/Page404Lazy';
import { ExampleTasks } from './pages/ExampleTasks/ExampleTasks';
import { ToDo } from './pages/ExampleTasks/Tasks/ToDo/ToDo';
import { SearchComponent } from './pages/ExampleTasks/Tasks/SearchComponent/SearchComponent';
import { RestApi } from './pages/ExampleTasks/Tasks/RESTApi/RESTApi';
import { ReactForm } from './pages/ExampleTasks/Tasks/ReactForm/ReactForm';

export function Application() {
  return (
    <BrowserRouter basename="/">
      <Layout>
        <Routes>
          <Route path="/" element={<HomeLazy />} />
          <Route path="/redux" element={<ReduxLazy />} />
          <Route path="/interview" element={<InterviewLazy />} />
          <Route path="/leaflet" element={<Leaflet />} />
          <Route path="/learn-redux" element={<LearnRedux />} />
          <Route path="/type-script" element={<ExampleTasks />} />
          <Route path="/type-script/todos" element={<ToDo />} />
          <Route path="/type-script/search" element={<SearchComponent />} />
          <Route path="/type-script/react-form" element={<ReactForm />} />
          <Route path="/type-script/rest-api" element={<RestApi />} />
          <Route path="*" element={<Page404Lazy />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
