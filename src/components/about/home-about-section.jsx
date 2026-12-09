import { useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { usePortfolio } from '../../hooks/use-portfolio';
import AboutLineField from './about-line-field';
import AboutPrinciples from './about-principles';
import ExperienceBar from './experience-bar';
import RecordBoard from './record-board';

/** 개발 철학에 따라 흐려지거나 사라지는 정도 */
const fade = (opacity) => ({ opacity, transition: 'opacity 0.35s' });

/**
 * Home 탭의 About Me (어두운 배경 + 커서에 반응하는 기록 정리 화면)
 * 시인성: 핵심만 선명하게, 단순명료: 장식과 부가 정보를 감춥니다.
 *
 * Example usage:
 * <HomeAboutSection />
 */
export default function HomeAboutSection() {
  const { getHomeData } = usePortfolio();
  const { basicInfo } = getHomeData();
  const { name, education, major, career, experience, photo } = basicInfo;
  const [focus, setFocus] = useState(null);

  /** 핵심이 아닌 내용: 시인성에서는 흐리게, 단순명료에서는 감춤 */
  const minor = fade(focus === 'visibility' ? 0.25 : (focus === 'simple' ? 0 : 1));

  return (
    <Box component="section" id="about" aria-labelledby="about-heading" sx={{ width: '100%', color: '#fff', textAlign: 'left' }}>
      <AboutLineField isHidden={focus !== null} />
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 3, md: 4 }} sx={{ alignItems: 'center', mb: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box component="h2" id="about-heading" sx={{ m: 0, mb: 1.5, fontSize: '0.85rem', letterSpacing: '0.3em', color: '#2DD479' }}>
              ABOUT ME
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {photo && <Avatar src={photo} alt={`${name} 프로필 사진`} sx={{ width: 56, height: 56 }} />}
              <Box sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, fontWeight: 800, lineHeight: 1.2 }}>{name}</Box>
            </Box>
            <Box sx={{ color: 'rgba(255,255,255,0.7)', ...minor }}>{education} {major}</Box>
            <Box sx={{ fontWeight: 700 }}>{career}</Box>
            {/* Hero 의 큰 제목과 구분되도록, 메모처럼 읽히는 인용 상자로 보여줍니다. */}
            <Box
              component="figure"
              sx={{ m: 0, mt: 2.5, p: 2, borderRadius: 2, border: '1px dashed rgba(255,255,255,0.25)', bgcolor: 'rgba(255,255,255,0.04)', wordBreak: 'keep-all' }}
            >
              <Box component="figcaption" sx={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', ...minor }}>
                // 개발을 시작한 이유
              </Box>
              <Box sx={{ my: 1, fontSize: { xs: '1.15rem', md: '1.3rem' }, fontWeight: 300, lineHeight: 1.5 }}>
                “흩어진 기록을, 한눈에.”
              </Box>
              <Box sx={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', ...minor }}>
                업체가 늘수록 진단 결과와 회의 기록이 엑셀, 메일, 메신저에 흩어졌습니다.
                업체별 내용을 한곳에서 보는 도구를 만들기 위해 개발을 시작했습니다.
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ textAlign: 'center', ...fade(focus === 'visibility' ? 0.25 : (focus === 'simple' ? 0 : 1)) }}>
            <RecordBoard />
          </Grid>
        </Grid>

        <ExperienceBar experience={experience} />

        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mt: 2.5 }}>
          <AboutPrinciples focus={focus} onChange={setFocus} />
          <Button component={Link} to="/about" variant="contained" disableElevation sx={{ color: '#0B1F13', bgcolor: '#2DD479' }}>
            더 알아보기
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
