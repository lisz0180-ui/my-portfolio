const POINTS = 120;
const CRESTS = 10;
const AMPLITUDE = 16;

/**
 * 가운데에서 퍼지는 물결 모양의 clip-path
 * @param {number} progress - 0(보이지 않음) ~ 1(화면 전체)
 * @param {number} phase - 시간에 따라 커지는 값, 가장자리가 일렁입니다.
 */
export function waveClipPath(progress, width, height, phase = 0) {
  const maxRadius = Math.hypot(width, height) / 2 + AMPLITUDE;
  const radius = maxRadius * progress;
  /** 시작과 끝에서는 출렁임을 줄입니다. */
  const amplitude = AMPLITUDE * Math.sin(Math.PI * progress);
  const points = Array.from({ length: POINTS }, (_, index) => {
    const angle = (index / POINTS) * Math.PI * 2;
    /** 서로 반대로 도는 두 물결을 겹쳐 불규칙하게 일렁이게 합니다. */
    const swell = 0.7 * Math.sin(angle * CRESTS + progress * Math.PI * 4 + phase)
      + 0.3 * Math.sin(angle * (CRESTS - 4) - phase * 1.6);
    const r = Math.max(0, radius + amplitude * swell);
    return `${(width / 2 + r * Math.cos(angle)).toFixed(1)}px ${(height / 2 + r * Math.sin(angle)).toFixed(1)}px`;
  });
  return `polygon(${points.join(',')})`;
}
