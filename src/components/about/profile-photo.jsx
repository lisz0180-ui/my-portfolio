import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { readImageFile } from '../../utils/read-image-file';

/**
 * 프로필 사진 업로드 영역
 *
 * Props:
 * @param {string} photo - 사진 data URL, 없으면 빈 문자열 [Required]
 * @param {string} name - 대체 텍스트에 사용할 이름 [Required]
 * @param {function} onChange - 사진이 선택되면 data URL 을 전달 [Required]
 *
 * Example usage:
 * <ProfilePhoto photo={photo} name="홍길동" onChange={setPhoto} />
 */
export default function ProfilePhoto({ photo, name, onChange }) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFileChange = async (event) => {
    const [file] = event.target.files;
    /** 같은 파일을 다시 골라도 change 이벤트가 발생하도록 초기화 */
    event.target.value = '';
    if (!file) return;

    setErrorMessage('');
    setIsLoading(true);
    try {
      onChange(await readImageFile(file));
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
      <Avatar
        src={photo || undefined}
        alt={`${name} 프로필 사진`}
        sx={{
          width: { xs: 128, md: 160 },
          height: { xs: 128, md: 160 },
          bgcolor: 'var(--color-bg-secondary)',
          color: 'var(--color-text-muted)',
          border: '1px solid var(--color-border)',
        }}
      />
      <Button
        component="label"
        variant="outlined"
        disabled={isLoading}
        startIcon={isLoading ? <CircularProgress size={18} aria-label="사진 불러오는 중" /> : <PhotoCameraIcon />}
        sx={{ color: 'var(--color-primary-dark)', borderColor: 'var(--color-primary)' }}
      >
        {isLoading ? '불러오는 중' : (photo ? '사진 변경' : '사진 업로드')}
        <Box
          component="input"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          sx={{ position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden' }}
        />
      </Button>
      {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
    </Box>
  );
}
