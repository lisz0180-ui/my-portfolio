import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

/**
 * 경력을 '기간(크게) + 분야' 칸으로 표시
 *
 * Props:
 * @param {string} experience - '분야 N년' 을 쉼표로 이은 문자열 [Required]
 *
 * Example usage:
 * <CareerList experience="시장조사 5년, 바이어발굴 5년" />
 */
export default function CareerList({ experience }) {
  const careers = experience
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const match = item.match(/^(.*?)\s+(\d+년)$/);
      return match ? { field: match[1], period: match[2] } : { field: item, period: '' };
    });

  return (
    <Grid container component="ul" aria-label="경력" spacing={1.5} sx={{ m: 0, p: 0, listStyle: 'none' }}>
      {careers.map(({ field, period }) => (
        <Grid component="li" key={field} size={{ xs: 6, md: 3 }}>
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0.5,
              p: 1.5,
              borderRadius: 2,
              textAlign: 'center',
              bgcolor: 'var(--color-bg-secondary)',
              wordBreak: 'keep-all',
            }}
          >
            <Box sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{field}</Box>
            <Box sx={{ mt: 'auto', fontSize: { xs: '1.4rem', md: '1.6rem' }, fontWeight: 700 }}>{period}</Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
}
