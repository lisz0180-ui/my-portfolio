import Box from '@mui/material/Box';

/**
 * 구역 제목 (초록 막대 + 제목 + 오른쪽 동작)
 *
 * Props:
 * @param {string} title - 제목 [Required]
 * @param {string} id - 구역을 aria-labelledby 로 연결할 id [Required]
 * @param {node} children - 오른쪽에 둘 버튼 [Optional]
 *
 * Example usage:
 * <SectionHeading id="skills-title" title="스킬" />
 */
export default function SectionHeading({ title, id, children }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2, minHeight: 44 }}>
      <Box aria-hidden sx={{ width: 4, height: 24, borderRadius: 1, bgcolor: 'var(--color-primary)' }} />
      <Box
        component="h2"
        id={id}
        sx={{ m: 0, mr: 'auto', fontSize: { xs: '1.35rem', md: '1.6rem' }, lineHeight: 1.3 }}
      >
        {title}
      </Box>
      {children}
    </Box>
  );
}
