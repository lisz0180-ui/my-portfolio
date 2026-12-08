import { useContext } from 'react';
import { PortfolioContext } from '../context/portfolio-context';

/**
 * 포트폴리오 데이터 접근 훅
 */
export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio 는 PortfolioProvider 안에서 사용해야 합니다.');
  return context;
}
