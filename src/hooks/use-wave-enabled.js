import useMediaQuery from '@mui/material/useMediaQuery';

/**
 * 물결 전환 사용 조건: 마우스를 쓰는 PC, 충분한 창 크기, '동작 줄이기' 꺼짐.
 * 그 밖의 환경(모바일 포함)은 일반 스크롤입니다.
 */
export function useWaveEnabled() {
  return useMediaQuery(
    '(min-width: 900px) and (min-height: 600px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    { noSsr: true },
  );
}
