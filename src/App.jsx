import { Route, Routes, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import { ErrorBoundary, Header, PageTransition, SkipLink } from './components/common';
import HomePage from './pages/home-page';
import AboutPage from './pages/about-page';
import ProjectsPage from './pages/projects-page';

export default function App() {
  const { pathname } = useLocation();

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink />
      <Header />
      <PageTransition>
        <ErrorBoundary key={pathname}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>
        </ErrorBoundary>
      </PageTransition>
    </Box>
  );
}
