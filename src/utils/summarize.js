/**
 * 줄바꿈을 공백으로 합치고 maxLength 를 넘을 때만 잘라 '...' 을 붙입니다.
 */
export function summarize(text, maxLength) {
  const flat = text.replace(/\s+/g, ' ').trim();
  return flat.length > maxLength ? `${flat.slice(0, maxLength).trimEnd()}...` : flat;
}
