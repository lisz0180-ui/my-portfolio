import Button from '@mui/material/Button';

/**
 * 키보드 사용자를 위한 '본문 바로가기'. 포커스를 받을 때만 보입니다.
 * (HashRouter 에서 #앵커는 주소를 바꾸므로 버튼으로 포커스를 옮깁니다.)
 *
 * Example usage:
 * <SkipLink />
 */
export default function SkipLink() {
  return (
    <Button
      variant="contained"
      onClick={() => document.getElementById('main-content').focus()}
      sx={{
        position: 'fixed',
        top: 8,
        left: 8,
        zIndex: 20,
        color: '#0B1F13',
        transform: 'translateY(-200%)',
        '&:focus-visible': { transform: 'none' },
      }}
    >
      본문 바로가기
    </Button>
  );
}
