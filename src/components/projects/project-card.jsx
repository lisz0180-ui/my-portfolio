import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import GitHub from '@mui/icons-material/GitHub';
import OpenInNew from '@mui/icons-material/OpenInNew';
import useMediaQuery from '@mui/material/useMediaQuery';
import ProjectPreview from './project-preview';
import { PROJECT_PREVIEWS } from './project-slides';

/**
 * 프로젝트 카드 (썸네일/미리보기, 설명, 기술, 사이트/코드 링크)
 * 마우스를 올리면 미리보기가 재생되고, 터치/키보드는 '미리보기' 버튼을 씁니다.
 *
 * Props:
 * @param {object} project - { id, title, description, image, tags, demoUrl, codeUrl } [Required]
 *
 * Example usage:
 * <ProjectCard project={PROJECTS[0]} />
 */
export default function ProjectCard({ project }) {
  const { id, title, description, image, tags, demoUrl, codeUrl } = project;
  const [isPlaying, setIsPlaying] = useState(false);
  /** '동작 줄이기'에서는 마우스를 올려도 자동으로 시작하지 않습니다. */
  const isReduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Card
      elevation={0}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && !isReduced) setIsPlaying(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setIsPlaying(false);
      }}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'left',
        bgcolor: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: 2,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 28px rgba(0,0,0,0.12)' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
      }}
    >
      <ProjectPreview
        title={title}
        thumbnail={image}
        preview={PROJECT_PREVIEWS[id]}
        isPlaying={isPlaying}
        onToggle={() => setIsPlaying((prev) => !prev)}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5, p: 2 }}>
        <Box component="h3" sx={{ m: 0, fontSize: '1.2rem', lineHeight: 1.3 }}>{title}</Box>
        <Box sx={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>{description}</Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
          {tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" sx={{ bgcolor: 'var(--color-primary-light)', color: 'var(--color-text-primary)' }} />
          ))}
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 'auto' }}>
          <Button
            href={demoUrl}
            {...external}
            variant="contained"
            disableElevation
            startIcon={<OpenInNew />}
            aria-label={`${title} 사이트 보기 (새 탭)`}
            sx={{ color: '#0B1F13' }}
          >
            사이트 보기
          </Button>
          <Button
            href={codeUrl}
            {...external}
            startIcon={<GitHub />}
            aria-label={`${title} 코드 보기 (새 탭)`}
            sx={{ color: 'var(--color-text-primary)' }}
          >
            코드
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
