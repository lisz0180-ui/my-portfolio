import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import useMediaQuery from '@mui/material/useMediaQuery';
import { businessSkills, FLOW_SIZE } from './business-skills-data';
import SkillFlowNode from './skill-flow-node';
import { AUTO_INTERVAL } from './skills-data';

const hub = businessSkills.find((skill) => skill.isHub);
const nodes = businessSkills.filter((skill) => !skill.isHub);
/** 꼭짓점을 시계 방향으로 이은 오각형 외곽선 */
const outline = `M ${nodes.map(({ x, y }) => `${x} ${y}`).join(' L ')} Z`;

/** 가운데 원과 꼭짓점을 잇는 선 (가로는 %, 세로는 px). 데이터가 흐르는 방향으로 그립니다. */
function getPath({ x, y, isOutput }) {
  const center = `50 ${FLOW_SIZE.center}`;
  const point = `${x} ${y}`;
  return isOutput ? `M ${center} L ${point}` : `M ${point} L ${center}`;
}

/**
 * 비즈니스 역량의 연결 도표 (가운데: 데이터 분석, 둘레: 오각형으로 펼친 5개 역량)
 * 가만히 두면 항목이 차례로 켜지고, 가리키거나 탭하면 그 항목에 멈춥니다.
 *
 * Example usage:
 * <SkillFlow />
 */
export default function SkillFlow() {
  const [picked, setPicked] = useState(null);
  const [autoIndex, setAutoIndex] = useState(0);
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });

  useEffect(() => {
    if (picked || isReduced) return undefined;
    const timer = setInterval(() => setAutoIndex((prev) => (prev + 1) % businessSkills.length), AUTO_INTERVAL);
    return () => clearInterval(timer);
  }, [picked, isReduced]);

  /** '동작 줄이기'에서는 자동 재생 없이 전체 연결을 보여줍니다. */
  const active = businessSkills.find((skill) => skill.id === picked)
    ?? (isReduced ? hub : businessSkills[autoIndex]);

  return (
    <Box
      role="group"
      aria-label="비즈니스 역량 연결 도표"
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setPicked(null);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPicked(null);
      }}
      sx={{ width: '100%', maxWidth: 520, mx: 'auto', textAlign: 'center' }}
    >
      <Box sx={{ position: 'relative', height: FLOW_SIZE.height }}>
        <Box
          component="svg"
          aria-hidden
          viewBox={`0 0 100 ${FLOW_SIZE.height}`}
          preserveAspectRatio="none"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            fill: 'none',
            '& path': { vectorEffect: 'non-scaling-stroke', transition: 'stroke 0.3s' },
            /** 짧은 점선을 둥글게 그려, 선을 따라 흐르는 점처럼 보이게 합니다. */
            '& .skill-flow__dot': {
              stroke: 'var(--color-primary)',
              strokeWidth: 7,
              strokeLinecap: 'round',
              strokeDasharray: '0.1 48',
              animation: 'skill-flow-move 1.2s linear infinite',
            },
            '@keyframes skill-flow-move': { to: { strokeDashoffset: -48.1 } },
            '@media (prefers-reduced-motion: reduce)': { '& .skill-flow__dot': { display: 'none' } },
          }}
        >
          <path d={outline} stroke="var(--color-border-input)" strokeDasharray="4 4" />
          {nodes.map((skill) => {
            const isLit = active.related.includes(skill.id);
            return (
              <g key={skill.id}>
                <path d={getPath(skill)} stroke={isLit ? 'var(--color-primary)' : 'var(--color-border-input)'} strokeWidth={isLit ? 2 : 1} />
                {isLit && <path className="skill-flow__dot" d={getPath(skill)} />}
              </g>
            );
          })}
        </Box>

        {nodes.map((skill) => (
          <SkillFlowNode key={skill.id} skill={skill} isLit={active.related.includes(skill.id)} onPick={setPicked} />
        ))}

        <ButtonBase
          onClick={() => setPicked(hub.id)}
          onFocus={() => setPicked(hub.id)}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setPicked(hub.id);
          }}
          aria-label={`${hub.name}. ${hub.caption}`}
          sx={{
            position: 'absolute',
            top: FLOW_SIZE.center,
            left: '50%',
            translate: '-50% -50%',
            width: 92,
            height: 92,
            /** 이름이 두 줄로 놓이도록 좌우를 비웁니다. */
            px: 2,
            borderRadius: '50%',
            bgcolor: 'var(--color-primary)',
            /** 초록 위의 흰 글자는 대비가 낮아 진한 글자를 씁니다. */
            color: '#0B1F13',
            fontFamily: 'inherit',
            fontSize: '1rem',
            fontWeight: 700,
            lineHeight: 1.3,
            wordBreak: 'keep-all',
            '&:focus-visible': { outline: '2px solid var(--color-text-primary)', outlineOffset: 3 },
          }}
        >
          {hub.name}
        </ButtonBase>
      </Box>
      <Box
        sx={{
          minHeight: 48,
          mt: 1,
          fontSize: '0.9rem',
          lineHeight: 1.5,
          color: 'var(--color-text-secondary)',
          wordBreak: 'keep-all',
        }}
      >
        {active.caption}
      </Box>
    </Box>
  );
}
