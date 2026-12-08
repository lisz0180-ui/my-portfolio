import useMediaQuery from '@mui/material/useMediaQuery';

/**
 * Hero 의 화면 구분
 * 모바일: 767px 이하 / 태블릿: 768~1199px / 데스크톱: 1200px 이상
 */
export function useHeroLayout() {
  const isMobile = useMediaQuery('(max-width:767.95px)', { noSsr: true });
  const isDesktop = useMediaQuery('(min-width:1200px)', { noSsr: true });
  /** 값 하나를 화면 구분에 맞게 고릅니다. */
  const pick = (mobile, tablet, desktop) => {
    if (isMobile) return mobile;
    return isDesktop ? desktop : tablet;
  };
  return { isMobile, isDesktop, pick };
}
