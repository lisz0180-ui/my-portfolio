/**
 * 스킬 데이터
 * level: 숙련도(0~100), showInMain: Home 탭의 메인 스킬 후보 여부
 */
export const skillsData = [
  { id: 1, icon: 'orange-diamond', name: 'HTML', level: 80, category: 'Frontend', showInMain: true, description: '웹 페이지의 구조를 만드는 마크업 언어' },
  { id: 2, icon: 'palette', name: 'CSS', level: 75, category: 'Frontend', showInMain: true, description: '색상, 배치 등 화면 스타일을 꾸미는 언어' },
  { id: 3, icon: 'zap', name: 'JavaScript', level: 70, category: 'Frontend', showInMain: true, description: '웹에 동작과 상호작용을 더하는 프로그래밍 언어' },
  { id: 4, icon: 'atom', name: 'React', level: 60, category: 'Framework', showInMain: true, description: '컴포넌트 단위로 화면을 만드는 UI 라이브러리' },
  { id: 5, icon: 'target', name: 'Figma', level: 65, category: 'Design', showInMain: true, description: '화면 설계와 시안을 만드는 디자인 도구' },
];

/** '스킬 추가'에서 고를 수 있는 기술 (숙련도는 추가할 때 입력) */
export const skillCatalog = [
  { id: 6, icon: 'code', name: 'Vue.js', category: 'Frontend', description: '점진적으로 도입할 수 있는 UI 프레임워크' },
  { id: 7, icon: 'code', name: 'Angular', category: 'Frontend', description: '대규모 웹 앱을 위한 프레임워크' },
  { id: 8, icon: 'code', name: 'TypeScript', category: 'Frontend', description: '타입을 더한 JavaScript 확장 언어' },
  { id: 9, icon: 'server', name: 'Node.js', category: 'Backend', description: '서버에서 JavaScript를 실행하는 환경' },
  { id: 10, icon: 'server', name: 'Python', category: 'Backend', description: '데이터 처리와 서버 개발에 쓰는 프로그래밍 언어' },
  { id: 11, icon: 'server', name: 'Java', category: 'Backend', description: '기업용 서버 개발에 많이 쓰는 프로그래밍 언어' },
  { id: 12, icon: 'tool', name: 'Git', category: '도구 & 기타', description: '코드 변경 이력을 관리하는 버전 관리 도구' },
  { id: 13, icon: 'tool', name: 'React Native', category: '도구 & 기타', description: 'React로 모바일 앱을 만드는 프레임워크' },
  { id: 14, icon: 'tool', name: 'MongoDB', category: '도구 & 기타', description: '문서 형태로 저장하는 NoSQL 데이터베이스' },
];

/** Home 의 두 도표가 함께 쓰는 자동 재생 간격 (ms) */
export const AUTO_INTERVAL = 2400;

/** 카테고리 표시 순서와 색상 */
export const categoryColors = {
  Frontend: '#1A8CFF',
  Framework: '#7C4DFF',
  Design: '#E0488B',
  Backend: '#0F9D8A',
  '도구 & 기타': '#8A7A66',
};
