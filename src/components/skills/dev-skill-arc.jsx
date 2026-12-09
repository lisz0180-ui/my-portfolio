import Box from '@mui/material/Box';

const CENTER = 100;
const RADIUS = 86;
/** 확대/축소 한 번에 걸리는 시간 (초) */
const PULSE_SECONDS = 1.2;

/** 각도(12시 방향이 0, 시계 방향) start 부터 length 만큼의 원호 */
function getArcPath(start, length) {
  const point = (degree) => {
    const angle = ((degree - 90) * Math.PI) / 180;
    return `${(CENTER + RADIUS * Math.cos(angle)).toFixed(2)} ${(CENTER + RADIUS * Math.sin(angle)).toFixed(2)}`;
  };
  return `M ${point(start)} A ${RADIUS} ${RADIUS} 0 ${length > 180 ? 1 : 0} 1 ${point(start + length)}`;
}

/**
 * 개발 역량 원그래프의 조각 하나. 강조되면 커졌다 작아지기를 반복하고,
 * 강조되지 않으면 채도가 낮아집니다.
 *
 * Props:
 * @param {number} start - 시작 각도 [Required]
 * @param {number} length - 조각 전체의 각도 [Required]
 * @param {number} level - 숙련도(0~100), 진하게 채울 비율 [Required]
 * @param {string} color - 조각 색상 [Required]
 * @param {boolean} isActive - 강조 여부 [Required]
 * @param {boolean} isStill - 움직임을 끌지 여부 [Optional, 기본값: false]
 * @param {function} onPointerEnter - 마우스를 올리면 실행 [Required]
 * @param {function} onClick - 클릭/탭하면 실행 [Required]
 *
 * Example usage:
 * <DevSkillArc start={3} length={84} level={80} color="#1A8CFF" isActive onPointerEnter={pick} onClick={pick} />
 */
export default function DevSkillArc({ start, length, level, color, isActive, isStill = false, onPointerEnter, onClick }) {
  const isPulsing = isActive && !isStill;
  const track = getArcPath(start, length);
  const filled = getArcPath(start, (length * level) / 100);

  return (
    <Box
      component="g"
      onPointerEnter={onPointerEnter}
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        filter: isActive ? 'none' : 'saturate(0.15)',
        opacity: isActive ? 1 : 0.55,
        transition: 'filter 0.3s, opacity 0.3s',
        '& path': { strokeWidth: isActive ? 15 : 12, transition: 'stroke-width 0.3s' },
        '& .dev-arc__body': {
          /** 원의 중심을 기준으로 커지고 작아집니다. */
          transformOrigin: `${CENTER}px ${CENTER}px`,
          animation: isPulsing ? `dev-arc-pulse ${PULSE_SECONDS}s ease-in-out infinite` : 'none',
        },
        '@keyframes dev-arc-pulse': { '0%, 100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.07)' } },
      }}
    >
      {/* 흐린 원호는 전체(100%), 진한 원호는 숙련도 */}
      <g className="dev-arc__body">
        <path d={track} stroke={color} strokeOpacity={0.18} />
        <path d={filled} stroke={color} />
      </g>
    </Box>
  );
}
