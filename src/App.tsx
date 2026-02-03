import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import StyleAssistant from './pages/StyleAssistant';
import PhotoCoach from './pages/PhotoCoach';
import VirtualCompanion from './pages/VirtualCompanion';
import Profile from './pages/Profile';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/style-assistant" element={<StyleAssistant />} />
          <Route path="/photo-coach" element={<PhotoCoach />} />
          <Route path="/virtual-companion" element={<VirtualCompanion />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;