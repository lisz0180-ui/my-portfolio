/**
 * 섹션 하나에 쓰는 스크롤 길이 (화면 높이의 배수)
 * HOLD 동안은 화면이 고정되고, 이어지는 TRANSITION 동안 물결이 퍼집니다.
 * 숫자를 키우면 더 천천히 바뀝니다.
 */
export const WAVE_HOLD = 0.8;
export const WAVE_TRANSITION = 1.4;
export const WAVE_STEP = WAVE_HOLD + WAVE_TRANSITION;

/**
 * 스크롤한 화면 수 -> { current: 현재 섹션 순번, progress: 물결 진행률 0~1 }
 */
export function getWaveState(screens, count) {
  const lastStart = (count - 1) * WAVE_STEP;
  const clamped = Math.min(lastStart, Math.max(0, screens));
  let current = Math.floor(clamped / WAVE_STEP + 0.001);
  let progress = Math.max(0, clamped - current * WAVE_STEP - WAVE_HOLD) / WAVE_TRANSITION;
  /** 소수점 오차로 거의 도착한 상태는 도착으로 봅니다. */
  if (progress > 0.995) {
    current += 1;
    progress = 0;
  } else if (progress < 0.005) {
    progress = 0;
  }
  return { current, progress };
}
