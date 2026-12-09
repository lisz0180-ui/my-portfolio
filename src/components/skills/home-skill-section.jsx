import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { usePortfolio } from '../../hooks/use-portfolio';
import DevSkillRing from './dev-skill-ring';
import SkillDotField from './skill-dot-field';
import SkillFlow from './skill-flow';

/** 이 어두운 화면 안에서만 쓰는 색. 두 도표는 같은 변수를 읽어 그대로 따라옵니다. */
const darkPalette = {
  '--color-primary': '#2DD479',
  '--color-primary-dark': '#5FE39A',
  '--color-bg-primary': '#1A2438',
  '--color-bg-secondary': '#141C2E',
  '--color-text-primary': '#F2F4F8',
  '--color-text-secondary': '#B6BECD',
  '--color-text-muted': '#7F8AA0',
  '--color-border': '#2A354B',
  '--color-border-input': '#3A4661',
};

const COLUMNS = [
  { number: '01', title: '개발 역량' },
  { number: '02', title: '비즈니스 역량' },
];

/**
 * 칸 제목: 번호 + 이름 + 이어지는 가는 선
 */
const columnTitle = ({ number, title }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
    <Box component="span" aria-hidden sx={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--color-primary)' }}>{number}</Box>
    <Box component="h3" sx={{ m: 0, fontSize: { xs: '1.1rem', md: '1.2rem' }, color: 'var(--color-text-primary)' }}>{title}</Box>
    <Box aria-hidden sx={{ flexGrow: 1, height: '1px', bgcolor: 'var(--color-border)' }} />
  </Box>
);

/**
 * Home 탭의 스킬 섹션 (어두운 계기판 화면. 왼쪽: 개발 역량 원그래프, 오른쪽: 비즈니스 역량 도표)
 * 좁은 화면에서는 위아래로 놓입니다.
 *
 * Example usage:
 * <HomeSkillSection />
 */
export default function HomeSkillSection() {
  const { getHomeData } = usePortfolio();
  const { skills } = getHomeData();

  return (
    <Box component="section" id="skill-tree" aria-labelledby="skill-tree-heading" sx={{ width: '100%', textAlign: 'center', ...darkPalette }}>
      <SkillDotField />
      <Box sx={{ position: 'relative', zIndex: 1, color: 'var(--color-text-secondary)' }}>
        <Box
          component="h2"
          id="skill-tree-heading"
          sx={{ m: 0, mb: 2.5, fontSize: { xs: '1.6rem', md: '2rem' }, fontWeight: 300, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--color-text-primary)' }}
        >
          Skill Tree
        </Box>
        <Grid container spacing={{ xs: 4, md: 4 }} sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            {columnTitle(COLUMNS[0])}
            <DevSkillRing skills={skills} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {columnTitle(COLUMNS[1])}
            <SkillFlow />
          </Grid>
        </Grid>
        <Button
          component={Link}
          to="/about"
          variant="outlined"
          sx={{ color: 'var(--color-primary-dark)', borderColor: 'var(--color-primary)' }}
        >
          전체 스킬 보기
        </Button>
      </Box>
    </Box>
  );
}
