import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import useMediaQuery from '@mui/material/useMediaQuery';

/** 한 단계가 보이는 시간 (ms) */
const STAGE_MS = 4200;
/** 글자가 하나씩 나타나는 간격 (ms) */
const LETTER_MS = 38;
const GREEN = '#2DD479';

/** 개발을 시작한 이유 (임시 문구). hot: 초록으로 강조할 부분 */
const STAGES = [
  { label: '흩어짐', lines: [{ text: '찾는 데만 ' }, { text: '한참', hot: true }, { text: ' 걸렸습니다.' }], detail: '진단 결과는 엑셀에, 회의 기록은 메신저에. 지난번에 무엇을 안내했는지 찾는 일이 업무가 되어 갔습니다.' },
  { label: '질문', lines: [{ text: '한곳에서 ' }, { text: '볼 수는', hot: true }, { text: ' 없을까?' }], detail: '업체별 컨설팅 내용을 한곳에서 보고, 진행 상황을 바로 파악할 수 있는 플랫폼이 있으면 좋겠다고 생각했습니다.' },
  { label: '결심', lines: [{ text: '직접 ' }, { text: '만들기로', hot: true }, { text: ' 했습니다.' }], detail: '현장에서 겪은 불편은 현장을 아는 사람이 가장 잘 풀 수 있다고 믿었고, 그래서 개발을 시작했습니다.' },
  { label: '목표', lines: [{ text: '흩어진 기록을, ' }, { text: '한눈에.', hot: true }], detail: '바쁜 현장에서도 필요한 정보가 먼저 보이는 도구. 지금 만들고 있는 것의 이유입니다.' },
];

/**
 * 개발을 시작한 이유 카드. 4단계 문구가 글자 단위로 나타나며 차례로 바뀝니다.
 * 카드 위에 마우스를 올리거나 포커스하면 멈추고, 아래 막대를 눌러 단계를 고를 수 있습니다.
 *
 * Props:
 * @param {string} focus - 'visibility' | 'simple' | null (개발 철학 선택) [Optional, 기본값: null]
 *
 * Example usage:
 * <AboutReasonCard focus={focus} />
 */
export default function AboutReasonCard({ focus = null }) {
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });
  const [stage, setStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { lines, detail } = STAGES[stage];
  const isSimple = focus === 'simple';
  /** 부가 내용: 시인성에서는 흐리게, 단순명료에서는 감춤 */
  const minor = { opacity: focus === 'visibility' ? 0.25 : (isSimple ? 0 : 1), transition: 'opacity 0.35s' };
  let letterIndex = 0;

  return (
    <Box
      component="figure"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        m: 0,
        mt: 2.5,
        p: '1.5px',
        borderRadius: 3,
        wordBreak: 'keep-all',
        /** 테두리를 따라 도는 빛 */
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '200%',
          aspectRatio: '1',
          translate: '-50% -50%',
          background: `conic-gradient(from 0deg, transparent 0 70%, ${GREEN} 90%, #fff 100%)`,
          opacity: isSimple ? 0 : 1,
          transition: 'opacity 0.35s',
          animation: isReduced ? 'none' : 'reason-spin 5s linear infinite',
          animationPlayState: isPaused ? 'paused' : 'running',
          '@keyframes reason-spin': { to: { rotate: '360deg' } },
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          p: { xs: 2, md: 2.5 },
          borderRadius: 'calc(24px - 1.5px)',
          bgcolor: '#17171B',
          /** 커서 자리를 비추는 빛 */
          backgroundImage: isSimple ? 'none' : 'radial-gradient(circle 180px at var(--mx, 85%) var(--my, 0%), rgba(45,212,121,0.2), transparent 70%)',
        }}
      >
        {/* 뒤에 깔리는 큰 단계 번호 */}
        <Box
          aria-hidden
          sx={{ position: 'absolute', right: 14, top: 6, fontSize: '4.5rem', fontWeight: 900, lineHeight: 1, color: 'rgba(255,255,255,0.06)', ...minor }}
        >
          {String(stage + 1).padStart(2, '0')}
        </Box>

        <Box component="figcaption" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: 'monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', ...minor }}>
          <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: GREEN, animation: isReduced ? 'none' : 'reason-blink 1.4s ease-in-out infinite', '@keyframes reason-blink': { '50%': { opacity: 0.25 } } }} />
          개발을 시작한 이유 · {String(stage + 1).padStart(2, '0')}/{String(STAGES.length).padStart(2, '0')} {STAGES[stage].label}
        </Box>

        {/* key 가 바뀔 때마다 새로 그려 글자 애니메이션을 다시 시작합니다. */}
        <Box
          key={stage}
          aria-live="off"
          sx={{ position: 'relative', minHeight: { xs: 72, md: 92 }, my: 1.5, fontSize: { xs: '1.55rem', md: '1.95rem' }, fontWeight: 700, lineHeight: 1.3, color: '#fff' }}
        >
          {lines.map(({ text, hot }) => (
            <Box component="span" key={text} sx={{ color: hot ? GREEN : 'inherit' }}>
              {[...text].map((letter) => {
                const delay = letterIndex * LETTER_MS;
                letterIndex += 1;
                return (
                  <Box
                    component="span"
                    key={delay}
                    sx={{
                      display: 'inline-block',
                      whiteSpace: 'pre',
                      animation: isReduced ? 'none' : `reason-letter 0.5s ${delay}ms both ease-out`,
                      '@keyframes reason-letter': {
                        from: { opacity: 0, translate: '0 0.5em', filter: 'blur(6px)' },
                        to: { opacity: 1, translate: '0 0', filter: 'blur(0)' },
                      },
                    }}
                  >
                    {letter}
                  </Box>
                );
              })}
            </Box>
          ))}
        </Box>

        <Box sx={{ position: 'relative', minHeight: 66, fontSize: '0.9rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.75)', ...minor }}>
          {detail}
        </Box>

        {/* 단계 막대: 현재 단계는 시간이 차오르고, 다 차면 다음 단계로 넘어갑니다. */}
        <Box role="group" aria-label="단계 선택" sx={{ position: 'relative', display: 'flex', gap: 0.75, mt: 1.5, ...minor }}>
          {STAGES.map(({ label }, index) => (
            <ButtonBase
              key={label}
              onClick={() => setStage(index)}
              aria-label={`${index + 1}단계 ${label}`}
              aria-current={index === stage}
              sx={{ flex: 1, py: 1, alignItems: 'flex-end', '&:focus-visible': { outline: `2px solid ${GREEN}` } }}
            >
              <Box sx={{ position: 'relative', width: '100%', height: 4, borderRadius: 2, overflow: 'hidden', bgcolor: 'rgba(255,255,255,0.18)' }}>
                <Box
                  key={index === stage ? `run-${stage}` : `idle-${index}`}
                  onAnimationEnd={() => setStage((prev) => (prev + 1) % STAGES.length)}
                  sx={{
                    height: '100%',
                    bgcolor: GREEN,
                    width: index < stage || (index === stage && isReduced) ? '100%' : 0,
                    transformOrigin: 'left',
                    animation: index === stage && !isReduced ? `reason-fill ${STAGE_MS}ms linear forwards` : 'none',
                    animationPlayState: isPaused ? 'paused' : 'running',
                    '@keyframes reason-fill': { from: { width: '0%' }, to: { width: '100%' } },
                  }}
                />
              </Box>
            </ButtonBase>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
