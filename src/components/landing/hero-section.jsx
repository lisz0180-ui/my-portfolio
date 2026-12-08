import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { useHeroLayout } from '../../hooks/use-hero-layout';
import { usePortfolio } from '../../hooks/use-portfolio';
import { scrollToSection } from '../../utils/scroll-to-section';
import HeroActions from './hero-actions';
import HeroBackground from './hero-background';
import HeroCodeCard from './hero-code-card';
import HeroSocialLinks from './hero-social-links';
import HeroTyping from './hero-typing';
import ScrollHint from './scroll-hint';

/** Black Han Sans (굵기 400 하나, main.jsx 에서 불러옵니다) */
const HEADLINE_FONT = '"Black Han Sans", "Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';

/** 아래에서 위로 나타나는 효과 (delay 초 뒤 시작) */
const fadeUp = (delay) => ({
  animation: `hero-fade-up 0.7s ease-out ${delay}s both`,
  '@keyframes hero-fade-up': { from: { opacity: 0, translate: '0 20px' }, to: { opacity: 1, translate: '0 0' } },
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
});

/**
 * Home 의 Hero 섹션 (헤드라인, 소개, 버튼, 스크롤 안내)
 * 데스크톱은 2단, 태블릿과 모바일은 가운데 정렬 1단입니다.
 *
 * Example usage:
 * <HeroSection />
 */
export default function HeroSection() {
  const { aboutMeData } = usePortfolio();
  const { isMobile, isDesktop, pick } = useHeroLayout();
  const { name, experience } = aboutMeData.basicInfo;
  const fields = useMemo(
    () => experience.split(',').map((item) => item.replace(/\s*\d+년$/, '').trim()).filter(Boolean),
    [experience],
  );

  return (
    <Box
      component="section"
      id="hero"
      aria-labelledby="hero-title"
      sx={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        minHeight: pick('calc(100svh - 57px)', 'min(760px, calc(100svh - 57px))', 'min(760px, calc(100svh - 57px))'),
        pt: pick(3, 7, 10),
        /** 아래쪽은 '아래로 스크롤' 버튼 자리 */
        pb: pick(11, 13, 14),
        color: '#FFFFFF',
        background: 'linear-gradient(135deg, #0B1F13 0%, #10241F 45%, #101A2E 100%)',
      }}
    >
      <HeroBackground />
      <Container maxWidth={isDesktop ? 'lg' : 'md'} sx={{ position: 'relative', px: pick(2.5, 5, 3) }}>
        <Grid container spacing={8} sx={{ alignItems: 'center' }}>
          <Grid size={isDesktop ? 7 : 12}>
            <Box sx={{ textAlign: isDesktop ? 'left' : 'center' }}>
              <Box
                sx={{
                  ...fadeUp(0),
                  mb: pick(1.5, 2, 2.5),
                  fontSize: pick('1rem', '1.15rem', '1.25rem'),
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.85)',
                }}
              >
                안녕하세요, <strong>{name}</strong>입니다
              </Box>
              <Box
                component="h1"
                id="hero-title"
                sx={{
                  ...fadeUp(0.15),
                  m: 0,
                  mb: pick(2, 2.5, 3),
                  fontFamily: HEADLINE_FONT,
                  fontWeight: 400,
                  fontSize: pick('clamp(2.25rem, 11vw, 3rem)', '3.75rem', '4.5rem'),
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                  wordBreak: 'keep-all',
                }}
              >
                <Box component="span" sx={{ display: 'block' }}>흩어진 컨설팅</Box>
                <Box component="span" sx={{ display: 'block' }}>
                  기록을 <Box component="span" sx={{ color: '#2DD479' }}>한눈에</Box>
                </Box>
              </Box>
              <Box sx={{ ...fadeUp(0.3), mb: pick(1, 1.5, 2) }}>
                <HeroTyping words={fields} fontSize={pick('1.05rem', '1.3rem', '1.45rem')} />
              </Box>
              <Box
                sx={{
                  ...fadeUp(0.45),
                  maxWidth: '30em',
                  mx: isDesktop ? 0 : 'auto',
                  mb: pick(3, 4, 5),
                  fontSize: pick('0.95rem', '1.1rem', '1.15rem'),
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.78)',
                  wordBreak: 'keep-all',
                }}
              >
                현장 컨설팅 경험을 바탕으로, 업체별 기록을 보기 쉽고 단순하게 관리하는 도구를 만듭니다.
              </Box>
              <Box sx={fadeUp(0.6)}>
                <HeroActions
                  isStacked={isMobile}
                  isCentered={!isDesktop}
                  onProjectsClick={() => scrollToSection('projects')}
                  onContactClick={() => scrollToSection('contact')}
                />
              </Box>
              <Box sx={{ ...fadeUp(0.75), mt: pick(2.5, 3.5, 4) }}>
                <HeroSocialLinks isCentered={!isDesktop} />
              </Box>
            </Box>
          </Grid>
          {isDesktop && (
            <Grid size={5}>
              <Box sx={fadeUp(0.5)}>
                <HeroCodeCard name={name} />
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
      <Box sx={{ position: 'absolute', bottom: 8, left: 0, right: 0 }}>
        <ScrollHint isOnDark targetId="about" targetName="About Me" />
      </Box>
    </Box>
  );
}
