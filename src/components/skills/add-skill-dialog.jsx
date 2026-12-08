import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Slider from '@mui/material/Slider';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import { cardStyle, filledButtonStyle } from '../about/about-styles';

/** 다크 모드에서도 창과 입력칸이 화면 색을 따르도록 지정 */
const fieldStyle = {
  '& .MuiInputBase-root, & .MuiSelect-icon': { color: 'var(--color-text-primary)' },
  '& .MuiInputLabel-root:not(.Mui-focused)': { color: 'var(--color-text-secondary)' },
  '& .MuiOutlinedInput-root:not(.Mui-focused) .MuiOutlinedInput-notchedOutline': {
    borderColor: 'var(--color-border-input)',
  },
};
const paperStyle = { ...cardStyle, backgroundImage: 'none' };

/**
 * 스킬 추가 대화상자 (열 때마다 새로 마운트해 입력값을 초기화합니다)
 *
 * Props:
 * @param {array} options - 아직 추가하지 않은 기술 목록 [Required]
 * @param {function} onAdd - 추가할 스킬 객체를 전달 [Required]
 * @param {function} onClose - 대화상자를 닫을 때 실행 [Required]
 *
 * Example usage:
 * <AddSkillDialog options={options} onAdd={onAdd} onClose={close} />
 */
export default function AddSkillDialog({ options, onAdd, onClose }) {
  const [selectedId, setSelectedId] = useState('');
  const [level, setLevel] = useState(50);
  const [isMain, setIsMain] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const selected = options.find((option) => option.id === selectedId);
    if (!selected) return;
    onAdd({ ...selected, level, showInMain: isMain });
    onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs" slotProps={{ paper: { sx: paperStyle } }}>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>스킬 추가</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="기술"
            margin="dense"
            value={selectedId}
            sx={fieldStyle}
            slotProps={{ select: { MenuProps: { slotProps: { paper: { sx: paperStyle } } } } }}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            {options.map(({ id, name, category }) => (
              <MenuItem key={id} value={id}>{`${name} (${category})`}</MenuItem>
            ))}
          </TextField>
          <Box sx={{ mt: 2, mb: 1 }}>숙련도 {level}%</Box>
          <Box sx={{ px: 1 }}>
            <Slider
              value={level}
              step={5}
              min={0}
              max={100}
              aria-label="숙련도"
              onChange={(event, value) => setLevel(value)}
            />
          </Box>
          <FormControlLabel
            label="메인 스킬로 표시"
            control={<Switch checked={isMain} onChange={(event) => setIsMain(event.target.checked)} />}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} color="inherit">취소</Button>
          <Button type="submit" variant="contained" disabled={selectedId === ''} sx={filledButtonStyle}>추가</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
