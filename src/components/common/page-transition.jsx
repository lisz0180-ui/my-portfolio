import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';

const TITLES = { '/': 'Home', '/about': 'About Me', '/projects': 'Projects' };

/**
 * 본문 영역: 탭 전환 시 페이드 인, 맨 위로 이동, 문서 제목 갱신, 본문으로 포커스 이동
 *
 * Props:
 * @param {node} children - 라우트 내용 [Required]
 *
 * Example usage:
 * <PageTransition><Routes>...</Routes></PageTransition>
 */
export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = `${TITLES[pathname] ?? 'Portfolio'} | 포트폴리오`;
    /** 첫 접속에서는 포커스를 옮기지 않습니다. */
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <Box
      component="main"
      id="main-content"
      ref={mainRef}
      tabIndex={-1}
      sx={{ flexGrow: 1, width: '100%', display: 'flex', outline: 'none' }}
    >
      <Box
        key={pathname}
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          animation: 'page-fade-in 0.3s ease-out',
          '@keyframes page-fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
