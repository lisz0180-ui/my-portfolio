import { getWaveState, WAVE_HOLD, WAVE_STEP, WAVE_TRANSITION } from './wave-timing';

/** 버튼 이동 시 물결 한 번이 퍼지는 시간 (ms). 키우면 더 천천히 번집니다. */
const WAVE_DURATION = 600;
/** 여러 섹션을 건너뛸 때의 최대 시간 (ms) */
const WAVE_MAX_DURATION = 1200;
/** 사용자가 직접 조작하면 자동 이동을 멈춥니다. */
const CANCEL_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

let stopWaveScroll = () => {};

/**
 * 물결 위치(섹션 순번 + 진행률)를 from 에서 to 까지 일정 시간 동안 움직입니다.
 * 화면이 고정되는 HOLD 구간은 건너뛰어, 버튼을 누르면 바로 물결이 번집니다.
 */
function animateWave(from, to, toTop, track) {
  const duration = Math.min(WAVE_MAX_DURATION, Math.abs(to - from) * WAVE_DURATION);
  let frame = 0;
  let start = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    CANCEL_EVENTS.forEach((type) => window.removeEventListener(type, stop));
  };

  const step = (time) => {
    /** 다른 페이지로 이동하면 중단합니다. */
    if (!track.isConnected) {
      stop();
      return;
    }
    start = start || time;
    const ratio = duration ? Math.min(1, (time - start) / duration) : 1;
    /** 천천히 시작하고 천천히 멈춥니다. */
    const eased = (1 - Math.cos(Math.PI * ratio)) / 2;
    window.scrollTo({ top: toTop(from + (to - from) * eased), behavior: 'instant' });
    if (ratio < 1) {
      frame = requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  CANCEL_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  frame = requestAnimationFrame(step);
  return stop;
}

/**
 * id 의 섹션으로 부드럽게 이동합니다.
 * 물결 전환 화면에서는 섹션이 겹쳐 있으므로 해당 순번의 스크롤 위치로 이동합니다.
 */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  stopWaveScroll();
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = isReduced ? 'auto' : 'smooth';
  const layer = target.closest('[data-wave-index]');
  if (!layer) {
    /** 위로 이동 버튼까지 보이도록 섹션을 감싼 띠를 기준으로 이동합니다. */
    (target.closest('[data-band]') ?? target).scrollIntoView({ behavior });
    return;
  }
  const track = layer.closest('[data-wave-track]');
  const stage = layer.parentElement;
  const height = stage.offsetHeight;
  const trackTop = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
  const index = Number(layer.dataset.waveIndex);

  if (isReduced) {
    window.scrollTo({ top: trackTop + index * WAVE_STEP * height, behavior });
    return;
  }

  /** 물결 위치 -> 스크롤 위치 */
  const toTop = (position) => {
    const section = Math.floor(position);
    const progress = position - section;
    const offset = progress > 0 ? WAVE_HOLD + progress * WAVE_TRANSITION : 0;
    return trackTop + (section * WAVE_STEP + offset) * height;
  };
  const { current, progress } = getWaveState((window.scrollY - trackTop) / height, track.querySelectorAll('[data-wave-index]').length);
  stopWaveScroll = animateWave(current + progress, index, toTop, track);
}
