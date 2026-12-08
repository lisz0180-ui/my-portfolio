import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { SNS_ITEMS } from '../contact/contact-data';

const LABELS = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram' };

/** 예시 주소(your-id)는 다른 사람의 페이지로 갈 수 있어 보여주지 않습니다. */
const LINKS = SNS_ITEMS.filter(({ href }) => !href.includes('your-id'));

/**
 * Hero 의 소셜 링크 아이콘 (새 탭에서 열기). 주소는 contact-data.js 에서 관리합니다.
 *
 * Props:
 * @param {boolean} isCentered - 가운데 정렬 [Optional, 기본값: false]
 *
 * Example usage:
 * <HeroSocialLinks isCentered />
 */
export default function HeroSocialLinks({ isCentered = false }) {
  return (
    <Box sx={{ display: 'flex', gap: 1.5, justifyContent: isCentered ? 'center' : 'flex-start' }}>
      {LINKS.map(({ key, icon: Icon, href }) => (
        <Tooltip key={key} title={LABELS[key]}>
          <IconButton
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${LABELS[key]} (새 탭에서 열기)`}
            sx={{
              width: 48,
              height: 48,
              color: '#FFFFFF',
              border: '1px solid rgba(255,255,255,0.3)',
              transition: 'transform 0.2s, color 0.2s, border-color 0.2s, background-color 0.2s',
              '&:hover, &:focus-visible': {
                color: '#2DD479',
                borderColor: '#2DD479',
                bgcolor: 'rgba(45,212,121,0.12)',
                transform: 'translateY(-3px)',
              },
              '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
          >
            <Icon />
          </IconButton>
        </Tooltip>
      ))}
    </Box>
  );
}
