import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import useMediaQuery from '@mui/material/useMediaQuery';
import { FLOW_SIZE } from './business-skills-data';
import DevSkillArc from './dev-skill-arc';
import SkillIcon from './skill-icon';
import SkillTickRing from './skill-tick-ring';
import { AUTO_INTERVAL, categoryColors } from './skills-data';

/**
 * 항목 순번(왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래)에 맞는 원호의 시작 각도.
 * 각 항목과 가까운 쪽의 원호가 짝이 됩니다. (12시 방향이 0, 시계 방향)
 */
const START_ANGLES = [270, 0, 180, 90];
/** 원호 하나의 길이와 사이 간격 (도) */
const ARC = 84;
const GAP = 90 - ARC;

/** 아이콘과 같은 색을 원호에 씁니다. */
const getColor = ({ icon, category }) => (icon === 'orange-diamond' ? '#F57C00' : categoryColors[category]);

/**
 * 개발 역량 원그래프. 가운데에 항목을 두고, 둘레를 4등분한 원호가 각 숙련도만큼 채워집니다.
 * 가만히 두면 원호가 차례로 커졌다 작아지고, 항목이나 원호를 가리키거나 탭하면 그 항목에 멈춥니다.
 *
 * Props:
 * @param {array} skills - { id, icon, name, level, category, description } 최대 4개 [Required]
 *
 * Example usage:
 * <DevSkillRing skills={homeData.skills} />
 */
export default function DevSkillRing({ skills }) {
  const [pickedId, setPickedId] = useState(null);
  const [autoIndex, setAutoIndex] = useState(0);
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });
  const count = skills.length;

  useEffect(() => {
    if (pickedId !== null || isReduced || count === 0) return undefined;
    const timer = setInterval(() => setAutoIndex((prev) => (prev + 1) % count), AUTO_INTERVAL);
    return () => clearInterval(timer);
  }, [pickedId, isReduced, count]);

  /** '동작 줄이기'에서는 자동 재생 없이, 선택한 항목만 강조합니다. */
  const active = skills.find((skill) => skill.id === pickedId)
    ?? (isReduced ? undefined : skills[autoIndex % count]);

  if (skills.length === 0) return <Box>표시할 주요 스킬이 아직 없어요.</Box>;

  const pickByMouse = (id) => (event) => {
    if (event.pointerType === 'mouse') setPickedId(id);
  };

  return (
    <Box
      onPointerLeave={pickByMouse(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPickedId(null);
      }}
      sx={{ width: '100%', maxWidth: 520, mx: 'auto' }}
    >
      {/* 오른쪽 도표와 같은 높이를 써서 아래 문구의 위치를 맞춥니다. */}
      <Box sx={{ height: FLOW_SIZE.height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ position: 'relative', width: { xs: '86%', sm: '100%' }, maxWidth: 320, aspectRatio: '1' }}>
          <SkillTickRing />
          <Box component="svg" aria-hidden viewBox="0 0 200 200" sx={{ width: '100%', height: '100%', fill: 'none', overflow: 'visible' }}>
            {skills.map((skill, index) => (
              <DevSkillArc
                key={skill.id}
                start={START_ANGLES[index] + GAP / 2}
                length={ARC}
                level={skill.level}
                color={getColor(skill)}
                isActive={!active || skill.id === active.id}
                isStill={!active || isReduced}
                onPointerEnter={pickByMouse(skill.id)}
                onClick={() => setPickedId(skill.id)}
              />
            ))}
          </Box>

          <Box
            component="ul"
            aria-label="주요 개발 역량"
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              translate: '-50% -50%',
              width: '60%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 0.5,
              m: 0,
              p: 0,
              listStyle: 'none',
            }}
          >
            {skills.map((skill) => (
              <Box component="li" key={skill.id}>
                <ButtonBase
                  onPointerEnter={pickByMouse(skill.id)}
                  onClick={() => setPickedId(skill.id)}
                  onFocus={() => setPickedId(skill.id)}
                  aria-label={`${skill.name}, 숙련도 ${skill.level}%`}
                  sx={{
                    width: '100%',
                    py: 1,
                    flexDirection: 'column',
                    gap: 0.25,
                    borderRadius: 2,
                    fontFamily: 'inherit',
                    bgcolor: skill.id === active?.id ? 'var(--color-bg-primary)' : 'transparent',
                    /** 강조되지 않는 항목은 채도를 낮춥니다. */
                    filter: active && skill.id !== active.id ? 'saturate(0.15)' : 'none',
                    transition: 'filter 0.3s',
                    '&:focus-visible': { outline: '2px solid var(--color-primary)' },
                  }}
                >
                  <SkillIcon icon={skill.icon} color={categoryColors[skill.category]} />
                  <Box component="span" sx={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                    {skill.name}
                  </Box>
                  <Box component="span" sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {skill.level}%
                  </Box>
                </ButtonBase>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      <Box
        sx={{ minHeight: 48, mt: 1, fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}
      >
        {active ? active.description : '항목에 마우스를 올리거나 탭해 보세요.'}
      </Box>
    </Box>
  );
}
