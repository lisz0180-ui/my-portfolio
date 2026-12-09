import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';

/** 흩어진 상태의 위치(%)와 기울기(도). 정리되면 2열 3행의 표가 됩니다. */
const RECORDS = [
  { title: '진단 결과', source: '엑셀', x: 4, y: 6, angle: -11 },
  { title: '개선 과제', source: '메일', x: 52, y: 0, angle: 8 },
  { title: '회의 기록', source: '메신저', x: 30, y: 30, angle: -5 },
  { title: '바이어 목록', source: '엑셀', x: 0, y: 55, angle: 9 },
  { title: '안내 이력', source: '메일', x: 55, y: 42, angle: -13 },
  { title: '진행 상황', source: '메신저', x: 38, y: 72, angle: 6 },
];

const mix = (from, to, progress) => from + (to - from) * progress;

/**
 * 흩어진 기록 카드. 마우스를 왼쪽에서 오른쪽으로 옮길수록 가지런한 표로 정리됩니다.
 * 터치/키보드는 아래 버튼으로 바꿉니다.
 *
 * Example usage:
 * <RecordBoard />
 */
export default function RecordBoard() {
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });
  const [progress, setProgress] = useState(() => (isReduced ? 1 : 0));
  const isSorted = progress > 0.9;

  return (
    <Box
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || isReduced) return;
        const rect = event.currentTarget.getBoundingClientRect();
        /** 양 끝 15% 는 여유 구간이라 끝까지 가지 않아도 완전히 바뀝니다. */
        const ratio = (event.clientX - rect.left) / rect.width;
        setProgress(Math.min(1, Math.max(0, (ratio - 0.15) / 0.7)));
      }}
      sx={{ width: '100%', maxWidth: 420, mx: 'auto' }}
    >
      <Box component="ul" aria-label="업체별 기록" sx={{ position: 'relative', height: 220, m: 0, p: 0, listStyle: 'none' }}>
        {RECORDS.map(({ title, source, x, y, angle }, index) => (
          <Box
            component="li"
            key={title}
            sx={{
              position: 'absolute',
              left: `${mix(x, (index % 2) * 51, progress)}%`,
              top: `${mix(y, Math.floor(index / 2) * 35, progress)}%`,
              rotate: `${mix(angle, 0, progress)}deg`,
              width: mix(42, 49, progress) + '%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              height: 52,
              borderRadius: 1.5,
              border: '1px solid',
              borderColor: isSorted ? '#2DD479' : 'rgba(255,255,255,0.18)',
              bgcolor: 'rgba(38,38,44,0.92)',
              transition: 'left 0.25s, top 0.25s, rotate 0.25s, width 0.25s, border-color 0.25s',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
            }}
          >
            <Box component="span" sx={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{title}</Box>
            <Box component="span" sx={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap' }}>{source}</Box>
          </Box>
        ))}
      </Box>
      <Button
        size="small"
        aria-pressed={isSorted}
        onClick={() => setProgress(isSorted ? 0 : 1)}
        sx={{ mt: 1, color: isSorted ? '#2DD479' : 'rgba(255,255,255,0.75)' }}
      >
        {isSorted ? '한곳에 정리됨 · 다시 흩뜨리기' : '흩어진 기록 정리하기 →'}
      </Button>
    </Box>
  );
}
