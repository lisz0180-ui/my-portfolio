import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';

/** 선 사이 간격, 선을 나누는 점 간격, 커서가 영향을 주는 반경, 밀려나는 거리 (px) */
const LINE_GAP = 28;
const POINT_GAP = 14;
const REACH = 160;
const PUSH = 34;

/**
 * 섹션 띠 전체에 깔리는 가는 세로선. 커서 주변에서 휘어집니다.
 * 커서가 움직여 모양이 바뀌는 동안에만 다시 그립니다.
 *
 * Props:
 * @param {boolean} isHidden - 선 감추기 [Optional, 기본값: false]
 *
 * Example usage:
 * <AboutLineField isHidden={focus === 'simple'} />
 */
export default function AboutLineField({ isHidden = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas.closest('[data-band]') ?? canvas.parentElement;
    const context = canvas.getContext('2d');
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: -999, y: -999, power: 0 };
    const now = { ...target };
    let frame = 0;

    const draw = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = window.devicePixelRatio || 1;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.strokeStyle = 'rgba(45, 212, 121, 0.13)';
      context.lineWidth = 1;
      for (let baseX = LINE_GAP / 2; baseX < width; baseX += LINE_GAP) {
        context.beginPath();
        for (let y = 0; y <= height + POINT_GAP; y += POINT_GAP) {
          const dx = baseX - now.x;
          const dy = y - now.y;
          const distance = Math.hypot(dx, dy);
          const force = Math.max(0, 1 - distance / REACH) ** 2 * now.power;
          const x = baseX + (dx / (distance || 1)) * PUSH * force;
          if (y === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
    };

    /** 커서 위치를 부드럽게 따라가다가 도착하면 멈춥니다. */
    const loop = () => {
      now.x += (target.x - now.x) * 0.15;
      now.y += (target.y - now.y) * 0.15;
      now.power += (target.power - now.power) * 0.1;
      draw();
      const rest = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.power - now.power) * 100;
      frame = rest > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse' || isReduced) return;
      const rect = canvas.getBoundingClientRect();
      /** 화면에 맞춰 축소된 경우를 보정합니다. */
      const scale = rect.width / canvas.clientWidth || 1;
      target.x = (event.clientX - rect.left) / scale;
      target.y = (event.clientY - rect.top) / scale;
      if (target.power === 0) Object.assign(now, { x: target.x, y: target.y });
      target.power = 1;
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
      draw();
    });
    observer.observe(canvas);
    host.addEventListener('pointermove', handleMove);
    host.addEventListener('pointerleave', handleLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('pointermove', handleMove);
      host.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      aria-hidden
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity: isHidden ? 0 : 1,
        transition: 'opacity 0.35s',
      }}
    />
  );
}
