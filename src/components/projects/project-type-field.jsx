import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';

/** 줄마다 반복할 글자 */
const WORDS = ['PROJECTS', 'ECOMAP', 'REVIEW', 'REACT', 'SUPABASE', 'MUI'];
/** 커서를 화면 끝까지 옮길 때 글자 줄이 움직이는 거리 (px) */
const SHIFT = 260;
/** 커서 주변에서 글자가 색으로 채워지는 반경 (px) */
const SPOT = 210;

const rows = WORDS.map((_, index) => [...WORDS.slice(index), ...WORDS.slice(0, index)].join(' · '));

/**
 * 한 겹의 글자 줄. 짝수/홀수 줄은 서로 반대로 움직입니다.
 */
const renderRows = (textSx) => rows.map((text, index) => (
  <Box
    key={text}
    sx={{
      whiteSpace: 'nowrap',
      width: 'max-content',
      fontSize: { xs: '4rem', md: '7rem' },
      fontWeight: 900,
      lineHeight: 1.12,
      marginLeft: `-${SHIFT + (index % 3) * 90}px`,
      translate: `calc(var(--shift, 0px) * ${index % 2 === 0 ? 1 : -1}) 0`,
      transition: 'translate 0.6s ease-out',
      ...textSx,
    }}
  >
    {text} · {text}
  </Box>
));

/**
 * 섹션 띠 전체에 깔리는 큰 윤곽선 글자. 커서의 좌우 위치에 따라 줄이 엇갈려 흐르고,
 * 커서 주변에서는 글자가 색으로 채워집니다.
 *
 * Example usage:
 * <ProjectTypeField />
 */
export default function ProjectTypeField() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = root.closest('[data-band]') ?? root.parentElement;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse' || isReduced) return;
      const rect = root.getBoundingClientRect();
      /** 화면에 맞춰 축소된 경우를 보정합니다. */
      const scale = rect.width / root.offsetWidth || 1;
      root.style.setProperty('--spot-x', `${(event.clientX - rect.left) / scale}px`);
      root.style.setProperty('--spot-y', `${(event.clientY - rect.top) / scale}px`);
      root.style.setProperty('--spot', `${SPOT}px`);
      root.style.setProperty('--shift', `${((event.clientX - rect.left) / rect.width - 0.5) * SHIFT}px`);
    };
    const handleLeave = () => root.style.setProperty('--spot', '0px');

    host.addEventListener('pointermove', handleMove);
    host.addEventListener('pointerleave', handleLeave);
    return () => {
      host.removeEventListener('pointermove', handleMove);
      host.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  const layer = { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' };
  const mask = 'radial-gradient(circle var(--spot, 0px) at var(--spot-x, 0px) var(--spot-y, 0px), #000 40%, transparent 100%)';

  return (
    <Box
      ref={rootRef}
      aria-hidden
      sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'none', userSelect: 'none', textAlign: 'left' }}
    >
      <Box sx={layer}>
        {renderRows({ color: 'transparent', WebkitTextStroke: '1px var(--color-border)' })}
      </Box>
      <Box sx={{ ...layer, maskImage: mask, WebkitMaskImage: mask }}>
        {renderRows({ color: 'var(--color-primary)', opacity: 0.32 })}
      </Box>
    </Box>
  );
}
