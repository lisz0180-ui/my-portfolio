import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import NearMe from '@mui/icons-material/NearMe';

/** 장면 하나의 흐름 (ms): 커서 이동 시작 -> 클릭 -> 다음 장면 */
const MOVE_AT = 300;
const CLICK_AT = 1500;
const NEXT_AT = 2100;
/** 첫 장면에서 커서가 출발하는 위치 (%) */
const START_POINT = { x: 80, y: 80 };

/**
 * 캡처 화면을 넘기며 가짜 커서가 클릭하는 모습을 보여주는 슬라이드쇼.
 * 보일 때만 마운트하면 항상 첫 장면부터 재생됩니다.
 *
 * Props:
 * @param {string} title - 프로젝트 이름 [Required]
 * @param {object} preview - { ratio, background, slides: [{ image, caption, x, y }] } [Required]
 * @param {boolean} isManual - 자동 재생 없이 점을 눌러 넘김 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectSlideshow title="에코맵" preview={PROJECT_PREVIEWS.ecomap} />
 */
export default function ProjectSlideshow({ title, preview, isManual = false }) {
  const { ratio, background, slides } = preview;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('rest');

  useEffect(() => {
    if (isManual) return undefined;
    const timers = [
      setTimeout(() => setPhase('move'), MOVE_AT),
      setTimeout(() => setPhase('click'), CLICK_AT),
      setTimeout(() => {
        setPhase('rest');
        setIndex((prev) => (prev + 1) % slides.length);
      }, NEXT_AT),
    ];
    return () => timers.forEach(clearTimeout);
  }, [index, isManual, slides.length]);

  /** 장면이 바뀌면 커서는 직전에 클릭한 자리에서 다음 자리로 움직입니다. */
  const previous = index === 0 ? START_POINT : slides[index - 1];
  const point = phase === 'rest' ? previous : slides[index];
  /** 가로로 긴 화면은 너비에, 세로로 긴 화면은 높이에 맞춥니다. (미리보기 칸은 16:9) */
  const isWide = ratio >= 16 / 9;

  return (
    <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: background }}>
      <Box sx={{ position: 'relative', aspectRatio: `${ratio}`, width: isWide ? '100%' : 'auto', height: isWide ? 'auto' : '100%' }}>
        {slides.map((slide, slideIndex) => (
          <Box
            component="img"
            key={slide.image}
            src={slide.image}
            alt={slideIndex === index ? `${title} ${slide.caption} 화면` : ''}
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: slideIndex === index ? 1 : 0,
              transition: 'opacity 0.4s',
            }}
          />
        ))}
        {!isManual && (
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              left: `${point.x}%`,
              top: `${point.y}%`,
              width: 0,
              height: 0,
              transition: 'left 0.9s ease-in-out, top 0.9s ease-in-out',
            }}
          >
            {phase === 'click' && (
              <Box
                sx={{
                  position: 'absolute',
                  left: -16,
                  top: -16,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: '3px solid var(--color-primary)',
                  animation: 'project-click 0.6s ease-out forwards',
                  '@keyframes project-click': { from: { scale: '0.2', opacity: 1 }, to: { scale: '1.4', opacity: 0 } },
                }}
              />
            )}
            {/* 아이콘의 뾰족한 끝이 클릭 위치에 오도록 뒤집어 맞춥니다. */}
            <NearMe
              sx={{
                position: 'absolute',
                left: -3,
                top: -3,
                fontSize: 22,
                color: '#111',
                transform: 'scaleX(-1)',
                filter: 'drop-shadow(0 0 1.5px #fff) drop-shadow(0 1px 2px rgba(0,0,0,0.4))',
              }}
            />
          </Box>
        )}
      </Box>

      <Box
        sx={{
          position: 'absolute',
          left: 8,
          bottom: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 0.75,
          px: 1,
          py: 0.5,
          borderRadius: 10,
          bgcolor: 'rgba(0,0,0,0.7)',
          color: '#fff',
          fontSize: '0.75rem',
        }}
      >
        {slides.map((slide, slideIndex) => {
          const dot = { width: 8, height: 8, borderRadius: '50%', bgcolor: slideIndex === index ? '#2DD479' : 'rgba(255,255,255,0.4)' };
          if (!isManual) return <Box key={slide.image} aria-hidden sx={dot} />;
          return (
            <ButtonBase
              key={slide.image}
              onClick={() => setIndex(slideIndex)}
              aria-label={`${slide.caption} 화면 보기`}
              sx={{ p: 0.75, borderRadius: '50%' }}
            >
              <Box component="span" sx={dot} />
            </ButtonBase>
          );
        })}
        <Box component="span">{slides[index].caption}</Box>
      </Box>
    </Box>
  );
}
