import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import ScrollHint from './scroll-hint';

/**
 * 화면 너비를 가득 채우는 배경 + 가운데 카드 폭의 내용 + 위/아래 이동 버튼
 *
 * Props:
 * @param {string} background - 띠 배경색 [Required]
 * @param {object} previous - 위 섹션 { id, name } [Optional]
 * @param {object} next - 아래 섹션 { id, name } [Optional]
 * @param {boolean} isDark - 어두운 배경인지 (이동 버튼 색) [Optional, 기본값: false]
 * @param {node} children - 섹션 하나 (자체 테두리와 배경은 없앱니다) [Required]
 *
 * Example usage:
 * <SectionBand background="#fff" previous={{ id: 'hero', name: 'Hero' }}><ContactSection /></SectionBand>
 */
export default function SectionBand({ background, previous, next, isDark = false, children }) {
  return (
    <Box
      data-band
      sx={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', py: 1, bgcolor: background, scrollMarginTop: '57px' }}
    >
      {previous && <ScrollHint isUp isOnDark={isDark} targetId={previous.id} targetName={previous.name} />}
      <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
        <Container
          maxWidth="md"
          sx={{
            px: { xs: 2, md: 3 },
            py: { xs: 1.5, md: 1 },
            '& > section': { border: 0, bgcolor: 'transparent' },
            '& > section#contact': { p: 0 },
          }}
        >
          {children}
        </Container>
      </Box>
      {next && <ScrollHint isOnDark={isDark} targetId={next.id} targetName={next.name} />}
    </Box>
  );
}
