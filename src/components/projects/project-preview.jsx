import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import PlayArrow from '@mui/icons-material/PlayArrow';
import Stop from '@mui/icons-material/Stop';
import ProjectSlideshow from './project-slideshow';

/**
 * 프로젝트 카드의 화면 칸. 평소에는 썸네일, 재생 중에는 슬라이드쇼를 보여줍니다.
 * 슬라이드 이미지는 재생할 때 처음 불러옵니다.
 *
 * Props:
 * @param {string} title - 프로젝트 이름 [Required]
 * @param {string} thumbnail - 평소에 보여줄 이미지 [Required]
 * @param {object} preview - 슬라이드 정보, 없으면 썸네일만 표시 [Optional]
 * @param {boolean} isPlaying - 재생 여부 [Required]
 * @param {function} onToggle - 미리보기 버튼을 누르면 실행 [Required]
 *
 * Example usage:
 * <ProjectPreview title="에코맵" thumbnail={image} preview={preview} isPlaying={isPlaying} onToggle={toggle} />
 */
export default function ProjectPreview({ title, thumbnail, preview, isPlaying, onToggle }) {
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });

  return (
    <Box sx={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
      <Box
        component="img"
        src={thumbnail}
        alt={`${title} 화면`}
        loading="lazy"
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
      />
      {preview && isPlaying && <ProjectSlideshow title={title} preview={preview} isManual={isReduced} />}
      {preview && (
        <Button
          size="small"
          onClick={onToggle}
          startIcon={isPlaying ? <Stop /> : <PlayArrow />}
          aria-label={`${title} 미리보기 ${isPlaying ? '정지' : '재생'}`}
          sx={{
            position: 'absolute',
            right: 8,
            bottom: 8,
            minHeight: 32,
            borderRadius: 10,
            color: '#fff',
            bgcolor: 'rgba(0,0,0,0.7)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.85)' },
          }}
        >
          {isPlaying ? '정지' : '미리보기'}
        </Button>
      )}
    </Box>
  );
}
