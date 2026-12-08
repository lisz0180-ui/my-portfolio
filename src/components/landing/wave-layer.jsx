import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';

/**
 * 겹쳐 놓는 화면 하나. 내용이 화면보다 크면 전체가 보이도록 축소합니다.
 *
 * Props:
 * @param {number} index - 순번 [Required]
 * @param {string} background - 화면 배경 [Required]
 * @param {function} onFocus - 안의 요소가 포커스를 받으면 순번을 전달 [Required]
 * @param {function} layerRef - DOM 요소를 전달받는 ref 콜백 [Required]
 * @param {node} children - 섹션 내용 [Required]
 *
 * Example usage:
 * <WaveLayer index={0} background="#fff" onFocus={go} layerRef={setRef}>...</WaveLayer>
 */
export default function WaveLayer({ index, background, onFocus, layerRef, children }) {
  const boxRef = useRef(null);
  const contentRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = boxRef.current;
    const content = contentRef.current;
    const observer = new ResizeObserver(() => {
      setScale(Math.min(1, box.clientHeight / content.offsetHeight));
    });
    observer.observe(box);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={(node) => {
        boxRef.current = node;
        layerRef(node);
      }}
      data-wave-index={index}
      onFocus={(event) => {
        /** 키보드 이동만 처리합니다. (마우스 클릭 포커스는 제외) */
        if (event.target.matches(':focus-visible')) onFocus(index);
      }}
      sx={{ position: 'absolute', inset: 0, overflow: 'hidden', background }}
    >
      <Box
        ref={contentRef}
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          /** 축소해도 배경이 화면 폭을 채우도록 그만큼 넓게 잡습니다. */
          width: `${100 / scale}%`,
          transform: `translate(-50%, -50%) scale(${scale})`,
          /** Hero 는 화면 높이를 꽉 채웁니다. */
          '& > #hero': { minHeight: 'calc(100vh - 57px)' },
          /** 다른 섹션도 화면 높이를 채워 이동 버튼이 위아래 끝에 놓이게 합니다. */
          '& > [data-band]': { minHeight: 'calc(100vh - 57px)' },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
