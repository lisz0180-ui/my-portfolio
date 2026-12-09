import { memo, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Add from '@mui/icons-material/Add';
import { groupByCategory } from '../../utils/skills';
import { cardStyle } from '../about/about-styles';
import { SectionHeading } from '../ui';
import AddSkillDialog from './add-skill-dialog';
import SkillCard from './skill-card';
import { categoryColors, skillCatalog } from './skills-data';

/**
 * 스킬 섹션 (카테고리별 그룹 + 스킬 추가)
 *
 * Props:
 * @param {array} skills - 표시할 스킬 목록 [Required]
 * @param {function} onAddSkill - 새 스킬 객체를 전달 [Required]
 * @param {function} onLevelChange - (id, level) 를 전달 [Required]
 *
 * Example usage:
 * <SkillsSection skills={skills} onAddSkill={addSkill} onLevelChange={changeLevel} />
 */
function SkillsSection({ skills, onAddSkill, onLevelChange }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const groups = useMemo(() => groupByCategory(skills, Object.keys(categoryColors)), [skills]);
  const options = useMemo(
    () => skillCatalog.filter((item) => !skills.some((skill) => skill.id === item.id)),
    [skills],
  );

  return (
    <Box component="section" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title="개발 역량">
        <Button aria-pressed={isEditing} onClick={() => setIsEditing((prev) => !prev)} sx={{ color: 'var(--color-primary-dark)' }}>
          {isEditing ? '수정 완료' : '레벨 수정'}
        </Button>
        <Button
          variant="outlined"
          startIcon={<Add />}
          disabled={options.length === 0}
          onClick={() => setIsDialogOpen(true)}
          sx={{ color: 'var(--color-primary-dark)', borderColor: 'var(--color-primary)', bgcolor: 'var(--color-bg-primary)' }}
        >
          스킬 추가
        </Button>
      </SectionHeading>
      <Card elevation={0} sx={cardStyle}>
        <CardContent sx={{ p: { xs: 2, md: 3 }, '& > :first-of-type': { mt: 0 } }}>
          {groups.map(({ category, items }) => (
            <Box key={category} sx={{ mt: 3 }}>
              <Box component="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1, m: 0, mb: 1.5, fontSize: '1.1rem' }}>
                <Box aria-hidden sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: categoryColors[category] }} />
                {category}
              </Box>
              <Grid container spacing={2}>
                {items.map((skill) => (
                  <Grid key={skill.id} size={{ xs: 12, sm: 6, md: 4 }}>
                    <SkillCard
                      skill={skill}
                      color={categoryColors[category]}
                      isEditing={isEditing}
                      onLevelChange={onLevelChange}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}
        </CardContent>
      </Card>
      {isDialogOpen && (
        <AddSkillDialog options={options} onAdd={onAddSkill} onClose={() => setIsDialogOpen(false)} />
      )}
    </Box>
  );
}

export default memo(SkillsSection);
