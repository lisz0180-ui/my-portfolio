import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ArrowForward from '@mui/icons-material/ArrowForward';
import ProjectGrid from './project-grid';
import ProjectTypeField from './project-type-field';
import { PROJECTS } from './projects-data';

/**
 * Home 의 Projects 섹션 (큰 윤곽선 글자 배경 + 커서를 따라 기우는 카드)
 *
 * Example usage:
 * <HomeProjectsSection />
 */
export default function HomeProjectsSection() {
  return (
    <Box component="section" id="projects" aria-labelledby="projects-heading" sx={{ width: '100%' }}>
      <ProjectTypeField />
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
          <Box
            component="h2"
            id="projects-heading"
            sx={{ m: 0, fontSize: { xs: '2.6rem', md: '4rem' }, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1, color: 'var(--color-text-primary)' }}
          >
            Projects
            <Box component="sup" aria-label={`${PROJECTS.length}개`} sx={{ ml: 0.5, fontSize: '0.3em', color: 'var(--color-primary-dark)' }}>
              ({PROJECTS.length})
            </Box>
          </Box>
          <Button component={Link} to="/projects" endIcon={<ArrowForward />} sx={{ color: 'var(--color-text-primary)' }}>
            전체 프로젝트 보기
          </Button>
        </Box>
        <ProjectGrid isTilt />
      </Box>
    </Box>
  );
}
