import ecomapList from '../../assets/projects/slides/ecomap-1.jpg';
import ecomapPost from '../../assets/projects/slides/ecomap-2.jpg';
import ecomapMap from '../../assets/projects/slides/ecomap-3.jpg';
import travelList from '../../assets/projects/slides/travel-1.jpg';
import travelPost from '../../assets/projects/slides/travel-2.jpg';
import travelSearch from '../../assets/projects/slides/travel-3.jpg';

/**
 * 프로젝트별 미리보기 장면
 * ratio: 이미지의 가로/세로, x, y: 가짜 커서가 클릭하는 위치 (이미지 안에서의 %)
 */
export const PROJECT_PREVIEWS = {
  ecomap: {
    ratio: 488 / 751,
    background: '#F5F2EC',
    slides: [
      { image: ecomapList, caption: '발견 목록', x: 50, y: 17 },
      { image: ecomapPost, caption: '게시물 상세', x: 62.5, y: 96 },
      { image: ecomapMap, caption: '발견 지도', x: 35.5, y: 22.5 },
    ],
  },
  'travel-review': {
    ratio: 1138 / 640,
    background: '#F3F8FE',
    slides: [
      { image: travelList, caption: '리뷰 목록', x: 50, y: 47 },
      { image: travelPost, caption: '리뷰 상세', x: 43, y: 4 },
      { image: travelSearch, caption: '검색 결과', x: 22.5, y: 39 },
    ],
  },
};
