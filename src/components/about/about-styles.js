/** About Me 화면에서 함께 쓰는 스타일 (컬러 팔레트 디자인 시스템 기준) */

/** 흰 카드 */
export const cardStyle = {
  bgcolor: 'var(--color-bg-primary)',
  color: 'var(--color-text-primary)',
  border: '1px solid var(--color-border)',
  borderRadius: 2,
};

/** 초록 채움 버튼: 흰 글자는 대비가 낮아 진한 글자를 씁니다. */
export const filledButtonStyle = {
  '&:not(.Mui-disabled)': { color: '#0B1F13' },
  '&.Mui-disabled': { color: 'var(--color-text-muted)', bgcolor: 'var(--color-bg-secondary)' },
};
