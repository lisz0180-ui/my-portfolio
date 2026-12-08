import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

/**
 * 작업 결과 알림 (스크린 리더도 읽습니다)
 *
 * Props:
 * @param {string} message - 알림 문구, 빈 문자열이면 닫힘 [Required]
 * @param {function} onClose - 닫을 때 실행 [Required]
 *
 * Example usage:
 * <FeedbackSnackbar message={message} onClose={() => setMessage('')} />
 */
export default function FeedbackSnackbar({ message, onClose }) {
  return (
    <Snackbar
      open={Boolean(message)}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert severity="success" onClose={onClose}>{message}</Alert>
    </Snackbar>
  );
}
