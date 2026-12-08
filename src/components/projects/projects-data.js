import ecomapImage from '../../assets/projects/ecomap.jpg';
import travelReviewImage from '../../assets/projects/travel-review.jpg';

/** Home 의 Projects 섹션에 보여줄 프로젝트 */
export const PROJECTS = [
  {
    id: 'ecomap',
    title: '에코맵 (EcoMap)',
    description: '발견한 동식물을 사진과 위치로 공유하고 함께 분포도를 만드는 모바일 웹',
    image: ecomapImage,
    tags: ['React', 'MUI', 'Supabase', 'Leaflet'],
    demoUrl: 'https://lisz0180-ui.github.io/mini_sns/',
    codeUrl: 'https://github.com/lisz0180-ui/mini_sns',
  },
  {
    id: 'travel-review',
    title: '여행지 리뷰',
    description: '여행지 후기를 별점과 함께 남기고 검색해 보는 커뮤니티',
    image: travelReviewImage,
    tags: ['React', 'MUI', 'Supabase'],
    demoUrl: 'https://lisz0180-ui.github.io/my-community/',
    codeUrl: 'https://github.com/lisz0180-ui/my-community',
  },
];
