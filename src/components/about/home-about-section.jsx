import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { usePortfolio } from '../../hooks/use-portfolio';
import { TopSkillList } from '../skills';
import { SectionCard } from '../ui';
import HomeProfileCard from './home-profile-card';

/**
 * Home 탭의 About Me 영역 (요약 + 프로필 카드 + 주요 스킬 + '더 알아보기')
 *
 * Example usage:
 * <HomeAboutSection />
 */
export default function HomeAboutSection() {
  const { getHomeData } = usePortfolio();
  const { content, skills, basicInfo } = getHomeData();

  return (
    <SectionCard id="about" title="About Me" label="02">
      <Grid container spacing={3} sx={{ mt: 1, textAlign: 'left' }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {content.length === 0 && <Box>표시할 소개 글이 아직 없어요.</Box>}
            {content.map(({ id, title, summary }) => (
              <Box key={id}>
                <Box
                  component="h3"
                  sx={{ m: 0, mb: 1, fontSize: { xs: '1.1rem', md: '1.25rem' }, color: 'var(--color-text-primary)' }}
                >
                  {title}
                </Box>
                <Box
                  sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    wordBreak: 'keep-all',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {summary}
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ height: '100%', textAlign: 'center' }}>
            <HomeProfileCard basicInfo={basicInfo} />
          </Box>
        </Grid>
      </Grid>
      <Box sx={{ my: 3, pt: 3, borderTop: '1px solid var(--color-border)' }}>
        <TopSkillList skills={skills} />
      </Box>
      <Button
        component={Link}
        to="/about"
        variant="contained"
        disableElevation
      >
        더 알아보기
      </Button>
    </SectionCard>
  );
}
