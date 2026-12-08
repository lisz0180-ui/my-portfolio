import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import GitHub from '@mui/icons-material/GitHub';
import OpenInNew from '@mui/icons-material/OpenInNew';

/**
 * 프로젝트 카드 (썸네일, 설명, 기술, 사이트/코드 링크)
 *
 * Props:
 * @param {object} project - { title, description, image, tags, demoUrl, codeUrl } [Required]
 *
 * Example usage:
 * <ProjectCard project={PROJECTS[0]} />
 */
export default function ProjectCard({ project }) {
  const { title, description, image, tags, demoUrl, codeUrl } = project;
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <Card
      elevation={0}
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
      <CardMedia
        component="img"
        image={image}
        alt={`${title} 화면`}
        loading="lazy"
        sx={{ aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'top' }}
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
