import type { Component } from 'solid-js';
import { CriteriaForm } from './preferences/CriteriaForm';
import { Intro } from './Intro';

const App: Component = () => {
  return (
    <>
      <Intro />
      <CriteriaForm />
    </>
  );
};

export default App;
