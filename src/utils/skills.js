/**
 * 숙련도 높은 순으로 정렬한 새 배열 (동점이면 원래 순서 유지)
 */
export function sortByLevel(skills) {
  return [...skills].sort((a, b) => b.level - a.level);
}

/**
 * Home 탭 연동용: showInMain 스킬 중 숙련도 상위 count 개
 */
export function getTopSkills(skills, count) {
  return sortByLevel(skills.filter((skill) => skill.showInMain)).slice(0, count);
}

/**
 * categoryOrder 순서로 [{ category, items }] 생성, 비어 있는 카테고리는 제외
 */
export function groupByCategory(skills, categoryOrder) {
  return categoryOrder
    .map((category) => ({ category, items: skills.filter((skill) => skill.category === category) }))
    .filter(({ items }) => items.length > 0);
}
