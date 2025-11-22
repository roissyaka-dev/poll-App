import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CreatePoll from './pages/CreatePoll';
import TakePoll from './pages/TakePoll';
import Results from './pages/Results';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePoll />} />
        <Route path="/poll/:id" element={<TakePoll />} />
        <Route path="/results/:id" element={<Results />} />
      </Routes>
    </Layout>
  );
}

export default App;
