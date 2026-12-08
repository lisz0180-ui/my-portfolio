import Grid from '@mui/material/Grid';
import ProjectCard from './project-card';
import { PROJECTS } from './projects-data';

/**
 * 프로젝트 카드 목록 (모바일 1열, 600px 이상 2열). Home 과 Projects 탭에서 함께 씁니다.
 *
 * Example usage:
 * <ProjectGrid />
 */
export default function ProjectGrid() {
  return (
    <Grid container spacing={3}>
      {PROJECTS.map((project) => (
        <Grid key={project.id} size={{ xs: 12, sm: 6 }}>
          <ProjectCard project={project} />
        </Grid>
      ))}
    </Grid>
  );
}
