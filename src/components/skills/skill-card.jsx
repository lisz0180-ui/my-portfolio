import { memo, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Tooltip from '@mui/material/Tooltip';
import SkillIcon from './skill-icon';

/**
 * 스킬 카드 (아이콘 + 기술명 + 숙련도 바, 호버 시 설명 툴팁)
 *
 * Props:
 * @param {object} skill - { id, icon, name, level, description } [Required]
 * @param {string} color - 카테고리 색상 [Required]
 * @param {boolean} isEditing - 숙련도 바 대신 슬라이더 표시 [Optional, 기본값: false]
 * @param {function} onLevelChange - (id, level) 를 전달 [Required]
 *
 * Example usage:
 * <SkillCard skill={skill} color="#1A8CFF" onLevelChange={changeLevel} />
 */
function SkillCard({ skill, color, isEditing = false, onLevelChange }) {
  const { id, icon, name, level, description } = skill;
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  /** 카드가 화면에 보일 때 바가 0 에서 숙련도까지 차오릅니다. */
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tooltip title={isEditing ? '' : description} describeChild arrow enterTouchDelay={0} leaveTouchDelay={3000}>
      <Box
        ref={cardRef}
        tabIndex={0}
        role="group"
        aria-label={`${name}, 숙련도 ${level}%`}
        sx={{
          height: '100%',
          p: 2,
          border: '1px solid var(--color-border)',
          borderRadius: 2,
          transition: 'border-color 0.2s',
          '&:hover': { borderColor: color },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <SkillIcon icon={icon} color={color} />
          <Box sx={{ flexGrow: 1, fontWeight: 700 }}>{name}</Box>
          <Box sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{level}%</Box>
        </Box>
        {isEditing ? (
          <Slider
            value={level}
            step={5}
            min={0}
            max={100}
            size="small"
            getAriaValueText={(value) => `${value}%`}
            aria-label={`${name} 숙련도 수정`}
            onChange={(event, value) => onLevelChange(id, value)}
            sx={{ display: 'block', color, py: 1 }}
          />
        ) : (
          <LinearProgress
            variant="determinate"
            value={isVisible ? level : 0}
            aria-label={`${name} 숙련도`}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'var(--color-bg-secondary)',
              '& .MuiLinearProgress-bar': {
                bgcolor: color,
                borderRadius: 4,
                transition: 'transform 1s ease-out',
              },
              '@media (prefers-reduced-motion: reduce)': {
                '& .MuiLinearProgress-bar': { transition: 'none' },
              },
            }}
          />
        )}
      </Box>
    </Tooltip>
  );
}

/** 값이 바뀐 카드만 다시 그립니다. */
export default memo(SkillCard);
