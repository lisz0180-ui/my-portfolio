import ButtonBase from '@mui/material/ButtonBase';
import Box from '@mui/material/Box';
import { FLOW_SIZE } from './business-skills-data';

/** 이름 + 설명 + 점이 차지하는 높이 (px) */
const LABEL_ABOVE_HEIGHT = 64;

/**
 * 도표의 꼭짓점 항목 하나 (이름 + 짧은 설명 + 점)
 *
 * Props:
 * @param {object} skill - { id, name, short, caption, x, y } [Required]
 * @param {boolean} isLit - 연결이 켜진 상태인지 [Required]
 * @param {function} onPick - 가리키거나 선택하면 id 를 전달 [Required]
 *
 * Example usage:
 * <SkillFlowNode skill={skill} isLit onPick={setPicked} />
 */
export default function SkillFlowNode({ skill, isLit, onPick }) {
  const { id, name, short, caption, x, y } = skill;
  /** 가운데보다 위의 항목은 글자가 점 위에, 아래 항목은 점 아래에 놓입니다. */
  const isAbove = y < FLOW_SIZE.center;

  return (
    <ButtonBase
      onClick={() => onPick(id)}
      onFocus={() => onPick(id)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onPick(id);
      }}
      aria-label={`${name}. ${caption}`}
      sx={{
        position: 'absolute',
        left: `${x}%`,
        translate: '-50% 0',
        /** 맨 위 항목은 옆에 다른 항목이 없어 넓게 씁니다. */
        width: x === 50 ? '60%' : (isAbove ? '30%' : '42%'),
        maxWidth: 200,
        /** 점의 중심(y)이 선의 끝에 오도록 맞춥니다. */
        top: isAbove ? y + 8 - LABEL_ABOVE_HEIGHT : y - 8,
        height: isAbove ? LABEL_ABOVE_HEIGHT : 'auto',
        flexDirection: isAbove ? 'column' : 'column-reverse',
        justifyContent: isAbove ? 'flex-end' : 'flex-start',
        gap: 0.5,
        borderRadius: 2,
        fontFamily: 'inherit',
        wordBreak: 'keep-all',
        '&:focus-visible': { outline: '2px solid var(--color-primary)' },
      }}
    >
      <Box component="span" sx={{ display: 'block', lineHeight: 1.3 }}>
        <Box
          component="span"
          sx={{
            display: 'block',
            fontSize: { xs: '0.85rem', md: '0.95rem' },
            fontWeight: 700,
            color: isLit ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
          }}
        >
          {name}
        </Box>
        <Box component="span" sx={{ display: 'block', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
          {short}
        </Box>
      </Box>
      <Box
        component="span"
        aria-hidden
        sx={{
          flexShrink: 0,
          width: 16,
          height: 16,
          borderRadius: '50%',
          border: '2px solid var(--color-primary)',
          bgcolor: isLit ? 'var(--color-primary)' : 'var(--color-bg-primary)',
          transition: 'background-color 0.3s',
        }}
      />
    </ButtonBase>
  );
}
