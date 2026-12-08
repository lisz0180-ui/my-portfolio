import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { ProjectGrid } from '../components/projects';

/**
 * Projects 페이지 (프로젝트 카드 목록)
 *
 * Example usage:
 * <Route path="/projects" element={<ProjectsPage />} />
 */
export default function ProjectsPage() {
  return (
    <Box sx={{ width: '100%', bgcolor: 'var(--color-bg-secondary)' }}>
      <Container maxWidth="md" sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
        <Box
          component="h1"
          sx={{ m: 0, mb: 3, textAlign: 'center', fontSize: { xs: '2rem', md: '2.5rem' }, lineHeight: 1.3 }}
        >
          Projects
        </Box>
        <ProjectGrid />
      </Container>
    </Box>
  );
}
