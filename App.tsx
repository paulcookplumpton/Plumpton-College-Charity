
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Purpose from './pages/Purpose';
import Impact from './pages/Impact';
import Trustees from './pages/Trustees';
import Donate from './pages/Donate';
import Contact from './pages/Contact';
import News from './pages/News';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/purpose" element={<Purpose />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/trustees" element={<Trustees />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
