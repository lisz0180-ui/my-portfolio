import { createContext } from 'react';

/** 값은 portfolio-provider.jsx 에서 제공하고, use-portfolio 훅으로 읽습니다. */
export const PortfolioContext = createContext(null);
