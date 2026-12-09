import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import { cardStyle } from '../about/about-styles';
import { SectionHeading } from '../ui';
import { businessSkills } from './business-skills-data';
import SkillFlow from './skill-flow';

/** 설명 목록은 조사 -> 분석 -> 결과물 순서로 읽히게 합니다. */
const LIST_ORDER = ['market', 'buyer', 'data', 'consulting', 'deck', 'report'];
const listItems = LIST_ORDER.map((id) => businessSkills.find((skill) => skill.id === id));

/**
 * About 페이지의 비즈니스 역량 (연결 도표 + 설명 목록)
 *
 * Example usage:
 * <BusinessSkillsSection />
 */
export default function BusinessSkillsSection() {
  return (
    <Box component="section" aria-labelledby="business-skills-title">
      <SectionHeading id="business-skills-title" title="비즈니스 역량" />
      <Card elevation={0} sx={cardStyle}>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box component="h3" sx={{ m: 0, mb: 3, textAlign: 'center', fontSize: { xs: '1.2rem', md: '1.5rem' }, wordBreak: 'keep-all' }}>
            흩어진 정보를, 하나의 근거로.
          </Box>
          <SkillFlow />
          <Grid container spacing={3} sx={{ mt: 4 }}>
            {listItems.map(({ id, name, description, links }) => (
              <Grid key={id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box sx={{ height: '100%', pt: 2, borderTop: '1px solid var(--color-border)', wordBreak: 'keep-all' }}>
                  <Box component="h4" sx={{ m: 0, mb: 1, fontSize: '1rem' }}>{name}</Box>
                  <Box sx={{ mb: 1, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>{description}</Box>
                  <Box sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{links}</Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
