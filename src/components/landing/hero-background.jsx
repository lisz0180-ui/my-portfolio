import Box from '@mui/material/Box';

const SHAPES = [
  { id: 'circle', top: '-90px', right: '-60px', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,212,121,0.35), transparent 70%)', delay: '0s' },
  { id: 'ring', bottom: '12%', left: '-50px', width: 160, height: 160, borderRadius: '50%', border: '2px solid rgba(45,212,121,0.3)', delay: '-3s' },
  { id: 'square', isWideOnly: true, top: '5%', left: '52%', width: 56, height: 56, borderRadius: '12px', border: '2px solid rgba(26,140,255,0.45)', delay: '-5s' },
  { id: 'diamond', isWideOnly: true, bottom: '18%', right: '8%', width: 28, height: 28, borderRadius: '4px', background: 'rgba(45,212,121,0.45)', delay: '-1.5s' },
];

/**
 * Hero 장식 배경 (점 격자 + 천천히 떠다니는 도형). 화면 낭독기에서는 숨깁니다.
 *
 * Example usage:
 * <HeroBackground />
 */
export default function HeroBackground() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        '@keyframes hero-float': {
          '0%, 100%': { translate: '0 0', rotate: '0deg' },
          '50%': { translate: '0 -18px', rotate: '12deg' },
        },
      }}
    >
      {SHAPES.map(({ id, delay, isWideOnly, ...shape }) => (
        <Box
          key={id}
          style={shape}
          sx={{
            position: 'absolute',
            /** 좁은 화면에서는 글자와 겹치므로 숨깁니다. */
            display: isWideOnly ? 'none' : 'block',
            '@media (min-width: 1200px)': { display: 'block' },
            animation: `hero-float 9s ease-in-out ${delay} infinite`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        />
      ))}
    </Box>
  );
}
