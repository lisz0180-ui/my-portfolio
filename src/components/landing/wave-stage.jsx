import { useCallback, useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import { waveClipPath } from '../../utils/wave-shape';
import { getWaveState, WAVE_STEP } from '../../utils/wave-timing';
import WaveLayer from './wave-layer';

const HEADER_HEIGHT = 57;
const STAGE_HEIGHT = `calc(100vh - ${HEADER_HEIGHT}px)`;

/**
 * 한 화면에 섹션 하나를 보여주고, 스크롤한 만큼 가운데에서 물결이 퍼지며 다음 섹션이 나타납니다.
 * 섹션은 일정 구간 고정되었다가 바뀌며, 전환 중에 멈추면 겹친 상태에서 물결이 일렁입니다.
 *
 * Props:
 * @param {array} items - { id, background, content } 목록 [Required]
 *
 * Example usage:
 * <WaveStage items={items} />
 */
export default function WaveStage({ items }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const veilRef = useRef(null);
  const layers = useRef([]);
  const count = items.length;

  /** 스크롤 위치에 맞춰 스타일만 바꿉니다. (프레임마다 React 를 다시 그리지 않습니다.) */
  const paint = useCallback((time = 0) => {
    const phase = time / 450;
    const stage = stageRef.current;
    const { clientWidth: width, clientHeight: height } = stage;
    const scrolled = HEADER_HEIGHT - trackRef.current.getBoundingClientRect().top;
    const { current, progress } = getWaveState(scrolled / height, count);

    layers.current.forEach((layer, index) => {
      const isCurrent = index === current;
      const isNext = index === current + 1 && progress > 0;
      const isActive = progress < 0.5 ? isCurrent : isNext;
      const clipPath = isNext ? waveClipPath(progress, width, height, phase) : 'none';
      if (isNext) veilRef.current.style.clipPath = clipPath;
      Object.assign(layer.style, {
        opacity: isCurrent ? '1' : (isNext ? String(Math.min(1, 0.25 + progress)) : '0'),
        zIndex: isNext ? '3' : (isCurrent ? '1' : '0'),
        clipPath,
        pointerEvents: isActive ? 'auto' : 'none',
      });
    });

    veilRef.current.style.display = progress > 0 ? 'block' : 'none';

    /** 물결 가장자리의 파문 */
    const size = Math.hypot(width, height) * progress;
    Object.assign(ringRef.current.style, {
      width: `${size}px`,
      height: `${size}px`,
      opacity: String(progress > 0 ? 1 - progress : 0),
      scale: String(1 + 0.012 * Math.sin(phase * 1.3)),
    });
    return progress;
  }, [count]);

  useEffect(() => {
    let frame = 0;
    /** 물결이 보이는 동안에만 계속 그려 일렁이게 합니다. 섹션이 고정된 구간에서는 멈춥니다. */
    const loop = (time) => {
      frame = paint(time) > 0 ? requestAnimationFrame(loop) : 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [paint]);

  const showLayer = useCallback((index) => {
    const height = stageRef.current.offsetHeight;
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT + index * WAVE_STEP * height;
    if (Math.abs(window.scrollY - top) > 2) window.scrollTo(0, top);
  }, []);

  return (
    <Box ref={trackRef} data-wave-track sx={{ width: '100%', height: `calc(${(count - 1) * WAVE_STEP + 1} * ${STAGE_HEIGHT})` }}>
      <Box
        ref={stageRef}
        sx={{ position: 'sticky', top: HEADER_HEIGHT, height: STAGE_HEIGHT, overflow: 'hidden', isolation: 'isolate' }}
      >
        {items.map(({ id, background, content }, index) => (
          <WaveLayer
            key={id}
            index={index}
            background={background}
            onFocus={showLayer}
            layerRef={(node) => {
              if (node) layers.current[index] = node;
            }}
          >
            {content}
          </WaveLayer>
        ))}
        {/* 물결 안쪽의 이전 섹션을 흐리게 해 글자가 겹쳐 읽히지 않도록 합니다. */}
        <Box
          ref={veilRef}
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            display: 'none',
            pointerEvents: 'none',
            backdropFilter: 'blur(14px)',
          }}
        />
        <Box
          ref={ringRef}
          aria-hidden
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            zIndex: 4,
            translate: '-50% -50%',
            borderRadius: '50%',
            opacity: 0,
            pointerEvents: 'none',
            border: '2px solid var(--color-primary)',
            boxShadow: '0 0 24px 4px rgba(45,212,121,0.35), inset 0 0 24px 4px rgba(45,212,121,0.25)',
            '&::before, &::after': {
              content: '""',
              position: 'absolute',
              borderRadius: '50%',
              border: '1px solid var(--color-primary)',
            },
            '&::before': { inset: '-28px', opacity: 0.5 },
            '&::after': { inset: '-60px', opacity: 0.25 },
          }}
        />
      </Box>
    </Box>
  );
}
