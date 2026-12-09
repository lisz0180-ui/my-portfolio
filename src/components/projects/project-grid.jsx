import Grid from '@mui/material/Grid';
import ProjectCard from './project-card';
import ProjectTilt from './project-tilt';
import { PROJECTS } from './projects-data';

/**
 * 프로젝트 카드 목록 (모바일 1열, 600px 이상 2열). Home 과 Projects 탭에서 함께 씁니다.
 *
 * Props:
 * @param {boolean} isTilt - 번호를 붙이고 커서를 따라 기울임 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectGrid isTilt />
 */
export default function ProjectGrid({ isTilt = false }) {
  return (
    <Grid container spacing={3}>
      {PROJECTS.map((project, index) => (
        <Grid key={project.id} size={{ xs: 12, sm: 6 }}>
          {isTilt ? (
            <ProjectTilt number={String(index + 1).padStart(2, '0')}>
              <ProjectCard project={project} />
            </ProjectTilt>
          ) : (
            <ProjectCard project={project} />
          )}
        </Grid>
      ))}
    </Grid>
  );
}
