import Box from '@mui/material/Box';
import { useTyping } from '../../hooks/use-typing';

/**
 * 경력 분야를 타이핑 효과로 보여주는 한 줄
 * (타이핑 때문에 이 컴포넌트만 자주 다시 그려지도록 분리했습니다.)
 *
 * Props:
 * @param {array} words - 번갈아 보여줄 문자열 목록 [Required]
 * @param {string} fontSize - 글자 크기 [Optional, 기본값: '1.05rem']
 *
 * Example usage:
 * <HeroTyping words={['시장조사', 'ESG컨설팅']} />
 */
export default function HeroTyping({ words, fontSize = '1.05rem' }) {
  const typed = useTyping(words);

  return (
    <Box sx={{ minHeight: '1.8em', fontSize, lineHeight: 1.6, fontWeight: 500 }}>
      {/* 화면 낭독기에는 전체 목록을 한 번에 전달 */}
      <Box component="span" sx={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)' }}>
        경력 분야: {words.join(', ')}
      </Box>
      <Box component="span" aria-hidden>
        <Box component="span" sx={{ color: '#2DD479', fontFamily: 'monospace', mr: 1 }}>&gt;</Box>
        {typed}
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            width: '2px',
            height: '1.1em',
            ml: '3px',
            verticalAlign: 'text-bottom',
            bgcolor: '#2DD479',
            animation: 'hero-caret 1s steps(1) infinite',
            '@keyframes hero-caret': { '50%': { opacity: 0 } },
            '@media (prefers-reduced-motion: reduce)': { display: 'none' },
          }}
        />
      </Box>
    </Box>
  );
}
