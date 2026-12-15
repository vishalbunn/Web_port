import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Layout from './Layout';
import Home from './pages/Home';
import ProjectCaseStudy from './pages/ProjectCaseStudy';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects/:id" element={<ProjectCaseStudy />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
