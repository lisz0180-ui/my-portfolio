import Box from '@mui/material/Box';

const LINES = [
  ['const ', 'developer', ' = {'],
  ['  name: ', null, ','],
  ['  from: ', "'컨설팅 현장'", ','],
  ['  goal: ', "'기록을 한눈에'", ','],
  ['  principle: ', "['시인성', '단순명료']", ','],
  ['};', '', ''],
];

/**
 * 개발자 느낌의 장식용 코드 창 (넓은 화면에서만 표시)
 *
 * Props:
 * @param {string} name - 코드에 표시할 이름 [Required]
 *
 * Example usage:
 * <HeroCodeCard name="홍길동" />
 */
export default function HeroCodeCard({ name }) {
  return (
    <Box
      aria-hidden
      sx={{
        borderRadius: 3,
        border: '1px solid rgba(255,255,255,0.14)',
        bgcolor: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(6px)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
        transition: 'transform 0.3s, border-color 0.3s',
        '&:hover': { transform: 'translateY(-6px)', borderColor: 'rgba(45,212,121,0.6)' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
      }}
    >
      <Box sx={{ display: 'flex', gap: 0.75, px: 2, py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        {['#E8383D', '#F5B942', '#2DD479'].map((color) => (
          <Box key={color} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }} />
        ))}
      </Box>
      <Box component="pre" sx={{ m: 0, p: 2, fontFamily: 'Consolas, monospace', fontSize: '0.85rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
        {LINES.map(([key, value, end]) => (
          <Box component="span" key={key} sx={{ display: 'block' }}>
            <Box component="span" sx={{ color: '#9CC9FF' }}>{key}</Box>
            <Box component="span" sx={{ color: '#7CE8AC' }}>{value ?? `'${name}'`}</Box>
            {end}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
