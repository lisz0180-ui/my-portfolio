import { memo } from 'react';
import Box from '@mui/material/Box';
import SkillIcon from './skill-icon';
import { categoryColors } from './skills-data';

/**
 * 주요 스킬을 아이콘 + 이름으로 나열
 *
 * Props:
 * @param {array} skills - { id, icon, name, category } 목록 [Required]
 *
 * Example usage:
 * <TopSkillList skills={homeData.skills} />
 */
function TopSkillList({ skills }) {
  if (skills.length === 0) return <Box>표시할 주요 스킬이 아직 없어요.</Box>;

  return (
    <Box
      component="ul"
      aria-label="주요 스킬"
      sx={{
        display: { xs: 'grid', sm: 'flex' },
        gridTemplateColumns: '1fr 1fr',
        justifyContent: 'center',
        gap: { xs: 2, md: 4 },
        m: 0,
        p: 0,
        listStyle: 'none',
      }}
    >
      {skills.map(({ id, icon, name, category }) => (
        <Box
          component="li"
          key={id}
          sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5, minWidth: 72 }}
        >
          <SkillIcon icon={icon} color={categoryColors[category]} />
          <Box sx={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{name}</Box>
        </Box>
      ))}
    </Box>
  );
}

export default memo(TopSkillList);
