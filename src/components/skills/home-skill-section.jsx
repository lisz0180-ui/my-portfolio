import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { usePortfolio } from '../../hooks/use-portfolio';
import { SectionCard } from '../ui';
import TopSkillList from './top-skill-list';

/**
 * Home 탭의 스킬 섹션 (상위 스킬 + '전체 스킬 보기')
 *
 * Example usage:
 * <HomeSkillSection />
 */
export default function HomeSkillSection() {
  const { getHomeData } = usePortfolio();
  const { skills } = getHomeData();

  return (
    <SectionCard id="skill-tree" title="Skill Tree" label="03" isSoft>
      <Box sx={{ my: 3 }}>
        <TopSkillList skills={skills} />
      </Box>
      <Button
        component={Link}
        to="/about"
        variant="outlined"
        sx={{ color: 'var(--color-primary-dark)', borderColor: 'var(--color-primary)' }}
      >
        전체 스킬 보기
      </Button>
    </SectionCard>
  );
}
