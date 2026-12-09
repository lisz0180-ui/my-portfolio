import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const PRINCIPLES = [
  { id: 'visibility', name: '시인성' },
  { id: 'simple', name: '단순명료' },
];

/**
 * 개발 철학 두 가지. 가리키거나 선택하면 화면이 그 원칙대로 바뀝니다.
 *
 * Props:
 * @param {string} focus - 'visibility' | 'simple' | null [Optional, 기본값: null]
 * @param {function} onChange - 바뀐 focus 값을 전달 [Required]
 *
 * Example usage:
 * <AboutPrinciples focus={focus} onChange={setFocus} />
 */
export default function AboutPrinciples({ focus = null, onChange }) {
  return (
    <Box role="group" aria-label="개발 철학" sx={{ display: 'flex', gap: 1 }}>
      {PRINCIPLES.map(({ id, name }) => (
        <Button
          key={id}
          variant="outlined"
          aria-pressed={focus === id}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') onChange(id);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') onChange(null);
          }}
          /** 터치는 다시 누르면 해제합니다. 마우스는 올려둔 상태를 유지합니다. */
          onClick={(event) => onChange(event.nativeEvent.pointerType !== 'mouse' && focus === id ? null : id)}
          onBlur={() => onChange(null)}
          sx={{
            borderRadius: 10,
            color: focus === id ? '#0B1F13' : '#fff',
            bgcolor: focus === id ? '#2DD479' : 'transparent',
            borderColor: 'rgba(255,255,255,0.35)',
            '&:hover': { bgcolor: focus === id ? '#2DD479' : 'rgba(255,255,255,0.08)', borderColor: '#2DD479' },
          }}
        >
          {name}
        </Button>
      ))}
    </Box>
  );
}
