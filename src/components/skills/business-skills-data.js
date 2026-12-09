/**
 * 비즈니스 역량 데이터 (설명은 임시 문구)
 * short: 도표의 짧은 설명, description / links: About 의 설명 목록
 * caption: 항목이 켜질 때 도표 아래에 보여줄 문구, related: 함께 켜지는 항목
 * x, y: 도표에서 점의 위치 (x 는 %, y 는 px), isOutput: 선의 점이 가운데에서 바깥으로 흐름
 * 가운데 항목은 isHub
 */
export const businessSkills = [
  {
    id: 'consulting',
    name: '비즈니스 컨설팅',
    short: 'ESG·중대재해처벌법',
    description: 'ESG 컨설팅, 중대재해처벌법 컨설팅 등 기업 상황에 맞는 진단과 개선 방향을 제안합니다.',
    links: '시장조사 · 데이터 분석 · 보고서와 연결',
    caption: '분석 결과를 ESG·중대재해처벌법 컨설팅으로 연결합니다.',
    related: ['consulting', 'market', 'data', 'report'],
    x: 50,
    y: 55,
    isOutput: true,
  },
  {
    id: 'buyer',
    name: '바이어조사',
    short: '바이어 발굴·특성',
    description: '잠재 바이어를 발굴하고 구매 조건과 특성을 정리합니다.',
    links: '데이터 분석 · 피치덱과 연결',
    caption: '바이어의 특성을 파악해 맞춤 제안으로 이어 갑니다.',
    related: ['buyer', 'data', 'deck'],
    x: 85,
    y: 148,
  },
  {
    id: 'report',
    name: '지속가능경영보고서 제작',
    short: 'ESG 성과 정리',
    description: 'ESG 활동과 성과를 지표 중심으로 정리합니다.',
    links: '시장조사 · 데이터 분석 · 컨설팅과 연결',
    caption: 'ESG 활동과 성과 데이터를 보고서로 정리합니다.',
    related: ['report', 'market', 'data', 'consulting'],
    x: 72,
    y: 299,
    isOutput: true,
  },
  {
    id: 'deck',
    name: '피치덱 제작',
    short: '제안·투자용',
    description: '핵심 메시지와 근거를 설득력 있는 발표 자료로 구성합니다.',
    links: '시장조사 · 바이어조사 · 데이터 분석과 연결',
    caption: '시장과 바이어 분석을 설득력 있는 피치덱으로 만듭니다.',
    related: ['deck', 'market', 'buyer', 'data'],
    x: 28,
    y: 299,
    isOutput: true,
  },
  {
    id: 'market',
    name: '시장조사',
    short: '시장·트렌드·경쟁사',
    description: '시장 규모, 트렌드, 경쟁사를 조사해 기회를 찾습니다.',
    links: '데이터 분석 · 컨설팅 · 피치덱 · 보고서와 연결',
    caption: '시장의 흐름을 읽어 컨설팅과 제안의 방향을 잡습니다.',
    related: ['market', 'data', 'consulting', 'deck', 'report'],
    x: 15,
    y: 148,
  },
  {
    id: 'data',
    name: '데이터 분석',
    short: '의사결정 근거',
    description: '조사 결과와 수치를 정리해 의사결정 근거를 만듭니다.',
    links: '모든 역량과 연결',
    caption: '모든 조사와 컨설팅의 근거를 데이터로 만듭니다.',
    related: ['consulting', 'buyer', 'report', 'deck', 'market', 'data'],
    isHub: true,
  },
];

/** 도표의 높이와 가운데 원의 세로 위치 (px) */
export const FLOW_SIZE = { height: 372, center: 190 };
