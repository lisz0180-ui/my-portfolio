import { WAVE_STEP } from './wave-timing';

/**
 * id 의 섹션으로 부드럽게 이동합니다.
 * 물결 전환 화면에서는 섹션이 겹쳐 있으므로 해당 순번의 스크롤 위치로 이동합니다.
 */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const layer = target.closest('[data-wave-index]');
  if (!layer) {
    /** 위로 이동 버튼까지 보이도록 섹션을 감싼 띠를 기준으로 이동합니다. */
    (target.closest('[data-band]') ?? target).scrollIntoView({ behavior });
    return;
  }
  const track = layer.closest('[data-wave-track]');
  const stage = layer.parentElement;
  const trackTop = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
  window.scrollTo({ top: trackTop + Number(layer.dataset.waveIndex) * WAVE_STEP * stage.offsetHeight, behavior });
}
