import { useEffect, useState } from 'react';

const TYPE_MS = 90;
const ERASE_MS = 45;
const HOLD_MS = 1600;

/**
 * words 를 한 글자씩 입력하고 지우기를 반복합니다.
 * '동작 줄이기' 설정에서는 첫 단어를 그대로 보여줍니다.
 */
export function useTyping(words) {
  const [isReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [step, setStep] = useState({ index: 0, length: 0, isErasing: false });
  const word = words[step.index % words.length] ?? '';

  useEffect(() => {
    if (isReduced || words.length === 0) return undefined;
    const isFull = !step.isErasing && step.length >= word.length;
    let delay = step.isErasing ? ERASE_MS : TYPE_MS;
    if (isFull) delay = HOLD_MS;

    const timer = setTimeout(() => {
      setStep(({ index, length, isErasing }) => {
        if (isFull) return { index, length, isErasing: true };
        if (!isErasing) return { index, length: length + 1, isErasing };
        if (length > 0) return { index, length: length - 1, isErasing };
        return { index: index + 1, length: 0, isErasing: false };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [step, word, words.length, isReduced]);

  return isReduced ? word : word.slice(0, step.length);
}
