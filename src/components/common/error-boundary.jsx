import { Component } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

/**
 * 화면을 그리다 오류가 나면 흰 화면 대신 안내를 보여줍니다.
 * (React 의 오류 경계는 클래스 컴포넌트로만 만들 수 있습니다.)
 *
 * Props:
 * @param {node} children - 보호할 화면 [Required]
 *
 * Example usage:
 * <ErrorBoundary key={pathname}><Routes>...</Routes></ErrorBoundary>
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    const { hasError } = this.state;
    const { children } = this.props;
    if (!hasError) return children;

    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Alert
          severity="error"
          action={<Button color="inherit" onClick={() => window.location.reload()}>새로고침</Button>}
        >
          화면을 표시하지 못했어요.
        </Alert>
      </Container>
    );
  }
}
