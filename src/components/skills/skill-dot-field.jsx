import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';

/** 점 간격, 커서가 비추는 반경 (px) */
const DOT_GAP = 26;
const REACH = 140;
/** 클릭 파동: 퍼지는 속도(px/ms), 두께(px), 지속 시간(ms) */
const WAVE_SPEED = 0.55;
const WAVE_WIDTH = 46;
const WAVE_LIFE = 1100;

/**
 * 섹션 띠 전체에 깔리는 점 격자. 커서 주변의 점이 커지며 밝아지고, 클릭하면 점의 파동이 퍼집니다.
 * 움직임이 있는 동안에만 다시 그립니다.
 *
 * Example usage:
 * <SkillDotField />
 */
export default function SkillDotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas.closest('[data-band]') ?? canvas.parentElement;
    const context = canvas.getContext('2d');
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: -999, y: -999, power: 0 };
    const now = { ...target };
    let waves = [];
    let frame = 0;

    const draw = (time) => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = window.devicePixelRatio || 1;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      for (let x = DOT_GAP / 2; x < width; x += DOT_GAP) {
        for (let y = DOT_GAP / 2; y < height; y += DOT_GAP) {
          const near = Math.max(0, 1 - Math.hypot(x - now.x, y - now.y) / REACH) * now.power;
          const ripple = waves.reduce((sum, wave) => {
            const age = time - wave.start;
            const gap = Math.abs(Math.hypot(x - wave.x, y - wave.y) - age * WAVE_SPEED);
            return sum + Math.max(0, 1 - gap / WAVE_WIDTH) * Math.max(0, 1 - age / WAVE_LIFE);
          }, 0);
          const glow = Math.min(1, near + ripple);
          context.fillStyle = glow > 0.02 ? `rgba(95, 227, 154, ${0.2 + glow * 0.7})` : 'rgba(150, 170, 210, 0.2)';
          context.beginPath();
          context.arc(x, y, 1.2 + glow * 2.8, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const loop = (time) => {
      now.x += (target.x - now.x) * 0.2;
      now.y += (target.y - now.y) * 0.2;
      now.power += (target.power - now.power) * 0.12;
      waves = waves.filter((wave) => time - wave.start < WAVE_LIFE);
      draw(time);
      const rest = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.power - now.power) * 100;
      frame = rest > 0.5 || waves.length > 0 ? requestAnimationFrame(loop) : 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    /** 화면에 맞춰 축소된 경우를 보정한 캔버스 안의 좌표 */
    const locate = (event) => {
      const rect = canvas.getBoundingClientRect();
      const scale = rect.width / canvas.clientWidth || 1;
      return { x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale };
    };
    const handleMove = (event) => {
      if (event.pointerType !== 'mouse' || isReduced) return;
      Object.assign(target, locate(event));
      if (target.power === 0) Object.assign(now, { x: target.x, y: target.y });
      target.power = 1;
      schedule();
    };
    const handleDown = (event) => {
      if (isReduced) return;
      waves.push({ ...locate(event), start: performance.now() });
      schedule();
    };
    const handleLeave = () => {
      target.power = 0;
      schedule();
    };

    const observer = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      draw(performance.now());
    });
    observer.observe(canvas);
    host.addEventListener('pointermove', handleMove);
    host.addEventListener('pointerdown', handleDown);
    host.addEventListener('pointerleave', handleLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('pointermove', handleMove);
      host.removeEventListener('pointerdown', handleDown);
      host.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      aria-hidden
      sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  );
}
