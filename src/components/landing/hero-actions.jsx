import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ArrowForward from '@mui/icons-material/ArrowForward';
import MailOutlined from '@mui/icons-material/MailOutlined';

const motion = {
  fontWeight: 700,
  transition: 'transform 0.2s, box-shadow 0.2s, background-color 0.2s, border-color 0.2s',
  '@media (prefers-reduced-motion: reduce)': { transition: 'none', animation: 'none' },
};

/**
 * Hero 의 주요 CTA(프로젝트 보기)와 보조 CTA(연락하기)
 *
 * Props:
 * @param {boolean} isStacked - 세로 배치 + 전체 너비 (모바일) [Optional, 기본값: false]
 * @param {boolean} isCentered - 가운데 정렬 [Optional, 기본값: false]
 * @param {function} onProjectsClick - '프로젝트 보기' 를 눌렀을 때 실행 [Required]
 * @param {function} onContactClick - '연락하기' 를 눌렀을 때 실행 [Required]
 *
 * Example usage:
 * <HeroActions onProjectsClick={toProjects} onContactClick={toContact} />
 */
export default function HeroActions({ isStacked = false, isCentered = false, onProjectsClick, onContactClick }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: isStacked ? 'column' : 'row',
        alignItems: isStacked ? 'stretch' : 'center',
        justifyContent: isCentered ? 'center' : 'flex-start',
        gap: isStacked ? 1.5 : 2,
        maxWidth: isStacked ? 420 : 'none',
        mx: 'auto',
      }}
    >
      <Button
        variant="contained"
        size="large"
        disableElevation
        onClick={onProjectsClick}
        endIcon={<ArrowForward />}
        sx={{
          ...motion,
          minHeight: 54,
          px: 3.5,
          fontSize: '1.1rem',
          color: '#0B1F13',
          bgcolor: '#2DD479',
          /** 처음 몇 번만 빛이 퍼지며 시선을 끕니다. */
          animation: 'cta-pulse 2s ease-out 1.2s 3',
          '@keyframes cta-pulse': {
            '0%': { boxShadow: '0 0 0 0 rgba(45,212,121,0.7)' },
            '100%': { boxShadow: '0 0 0 18px rgba(45,212,121,0)' },
          },
          '& .MuiButton-endIcon': { transition: 'translate 0.2s' },
          '&:hover': { bgcolor: '#5FE39A', transform: 'translateY(-3px)', boxShadow: '0 10px 24px rgba(45,212,121,0.35)' },
          '&:hover .MuiButton-endIcon': { translate: '4px 0' },
        }}
      >
        프로젝트 보기
      </Button>
      <Button
        variant="outlined"
        onClick={onContactClick}
        startIcon={<MailOutlined />}
        sx={{
          ...motion,
          minHeight: 48,
          px: 2.5,
          color: '#FFFFFF',
          borderColor: 'rgba(255,255,255,0.45)',
          '&:hover': { borderColor: '#2DD479', bgcolor: 'rgba(45,212,121,0.12)', transform: 'translateY(-2px)' },
        }}
      >
        연락하기
      </Button>
    </Box>
  );
}
