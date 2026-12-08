import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { filledButtonStyle } from './about-styles';

/**
 * 섹션 본문 편집기 (저장해야 반영됩니다)
 *
 * Props:
 * @param {string} title - 입력창 라벨에 쓸 섹션 제목 [Required]
 * @param {string} content - 편집을 시작할 본문 [Required]
 * @param {function} onSave - 저장할 본문을 전달 [Required]
 * @param {function} onCancel - 취소 시 실행 [Required]
 *
 * Example usage:
 * <ContentEditor title="개발 철학" content="..." onSave={save} onCancel={close} />
 */
export default function ContentEditor({ title, content, onSave, onCancel }) {
  const [draft, setDraft] = useState(content);
  const isEmpty = draft.trim() === '';

  return (
    <Box>
      <TextField
        label={`${title} 내용`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        multiline
        minRows={4}
        fullWidth
        autoFocus
        error={isEmpty}
        helperText={isEmpty ? '내용을 입력해주세요.' : ' '}
        sx={{
          '& .MuiInputBase-input': { color: 'var(--color-text-primary)' },
          '& .MuiInputLabel-root:not(.Mui-focused):not(.Mui-error)': { color: 'var(--color-text-secondary)' },
          '& .MuiOutlinedInput-root:not(.Mui-focused):not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderColor: 'var(--color-border-input)',
          },
        }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 1.5 }}>
        <Button color="inherit" onClick={onCancel}>취소</Button>
        <Button variant="contained" disableElevation disabled={isEmpty} onClick={() => onSave(draft)} sx={filledButtonStyle}>
          저장
        </Button>
      </Box>
    </Box>
  );
}
