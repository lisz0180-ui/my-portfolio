import Box from '@mui/material/Box';
import { SectionCard } from '../ui';
import ProjectGrid from './project-grid';

/**
 * Home 의 Projects 섹션
 *
 * Example usage:
 * <HomeProjectsSection />
 */
export default function HomeProjectsSection() {
  return (
    <SectionCard id="projects" title="Projects" label="04">
      <Box sx={{ mt: 2 }}>
        <ProjectGrid />
      </Box>
    </SectionCard>
  );
}
