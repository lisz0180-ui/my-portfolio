import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';

/**
 * 원그래프 바깥의 눈금 고리. 밝은 표시가 커서가 있는 방향을 가리키며 돕니다.
 *
 * Example usage:
 * <SkillTickRing />
 */
export default function SkillTickRing() {
  const svgRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg.closest('[data-band]') ?? svg.parentElement;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angle = 0;

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse' || isReduced) return;
      const rect = svg.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const next = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      /** 360도를 넘어갈 때 반대로 한 바퀴 돌지 않게 가까운 쪽으로 돕니다. */
      angle += ((((next - angle) % 360) + 540) % 360) - 180;
      markerRef.current.style.rotate = `${angle}deg`;
    };

    host.addEventListener('pointermove', handleMove);
    return () => host.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <Box
      component="svg"
      ref={svgRef}
      aria-hidden
      viewBox="0 0 200 200"
      sx={{ position: 'absolute', inset: '-7%', width: '114%', height: '114%', fill: 'none', pointerEvents: 'none' }}
    >
      <circle cx="100" cy="100" r="97" stroke="rgba(150,170,210,0.35)" strokeWidth="4" pathLength="360" strokeDasharray="0.6 5.4" />
      <Box component="g" ref={markerRef} sx={{ transformOrigin: '100px 100px', transition: 'rotate 0.25s ease-out' }}>
        {/* 12시 방향을 중심으로 한 밝은 눈금 */}
        <circle
          cx="100"
          cy="100"
          r="97"
          stroke="#5FE39A"
          strokeWidth="6"
          pathLength="360"
          strokeDasharray="1.2 4.8 1.2 4.8 1.2 4.8 1.2 4.8 1.2 4.8 1.2 400"
          transform="rotate(-105.6 100 100)"
        />
      </Box>
    </Box>
  );
}
