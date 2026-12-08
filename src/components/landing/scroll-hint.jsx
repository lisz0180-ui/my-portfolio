import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import { scrollToSection } from '../../utils/scroll-to-section';

/**
 * 위/아래 섹션으로 이동하는 버튼 (글자 + 움직이는 화살표)
 *
 * Props:
 * @param {string} targetId - 이동할 섹션 id [Required]
 * @param {string} targetName - 화면 낭독기에 알려줄 섹션 이름 [Required]
 * @param {boolean} isUp - 위로 이동 버튼 여부 [Optional, 기본값: false]
 * @param {boolean} isOnDark - 어두운 배경 위에 있는지 [Optional, 기본값: false]
 *
 * Example usage:
 * <ScrollHint targetId="about" targetName="About Me" />
 */
export default function ScrollHint({ targetId, targetName, isUp = false, isOnDark = false }) {
  const label = isUp ? '위로 스크롤' : '아래로 스크롤';
  const Arrow = isUp ? KeyboardArrowUp : KeyboardArrowDown;
  const move = isUp ? '-6px' : '6px';

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Button
        onClick={() => scrollToSection(targetId)}
        aria-label={`${label}: ${targetName} 섹션으로 이동`}
        sx={{
          /** 위로 버튼은 화살표가 글자 위에 옵니다. */
          flexDirection: isUp ? 'column-reverse' : 'column',
          minWidth: 88,
          minHeight: 48,
          py: 0.25,
          color: isOnDark ? 'rgba(255,255,255,0.85)' : 'var(--color-text-secondary)',
          fontSize: '0.8rem',
          lineHeight: 1.2,
          '&:hover': { color: isOnDark ? '#2DD479' : 'var(--color-primary-dark)', bgcolor: 'transparent' },
        }}
      >
        {label}
        <Arrow
          sx={{
            fontSize: isOnDark ? 35 : 28,
            animation: `scroll-hint-${isUp ? 'up' : 'down'} 1.8s ease-in-out infinite`,
            [`@keyframes scroll-hint-${isUp ? 'up' : 'down'}`]: {
              '0%, 100%': { translate: '0 0' },
              '50%': { translate: `0 ${move}` },
            },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        />
      </Button>
    </Box>
  );
}
