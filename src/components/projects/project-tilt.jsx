import { useRef } from 'react';
import Box from '@mui/material/Box';

/** 최대 기울기 (도) */
const MAX_TILT = 6;

/**
 * 커서 위치를 향해 입체적으로 기울고, 커서 자리에 빛이 비치는 틀
 *
 * Props:
 * @param {string} number - 틀 위에 표시할 번호 [Required]
 * @param {node} children - 기울일 카드 [Required]
 *
 * Example usage:
 * <ProjectTilt number="01"><ProjectCard project={project} /></ProjectTilt>
 */
export default function ProjectTilt({ number, children }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    ref.current.style.transform = `perspective(900px) rotateX(${(0.5 - y) * MAX_TILT}deg) rotateY(${(x - 0.5) * MAX_TILT}deg)`;
    ref.current.style.setProperty('--light-x', `${x * 100}%`);
    ref.current.style.setProperty('--light-y', `${y * 100}%`);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
      <Box aria-hidden sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--color-primary-dark)' }}>
        {number}
        <Box sx={{ flexGrow: 1, height: '1px', bgcolor: 'var(--color-border)' }} />
      </Box>
      <Box
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={() => {
          ref.current.style.transform = '';
        }}
        sx={{
          position: 'relative',
          flexGrow: 1,
          borderRadius: 2,
          transition: 'transform 0.2s ease-out',
          /** 카드 자체의 위로 뜨는 효과는 기울기와 겹치지 않게 끕니다. */
          '& > .MuiCard-root:hover': { transform: 'none' },
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            opacity: 0,
            transition: 'opacity 0.3s',
            background: 'radial-gradient(circle 220px at var(--light-x, 50%) var(--light-y, 50%), rgba(45,212,121,0.22), transparent 70%)',
          },
          '@media (hover: hover)': { '&:hover::after': { opacity: 1 } },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
