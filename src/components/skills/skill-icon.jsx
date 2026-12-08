import SvgIcon from '@mui/material/SvgIcon';
import Bolt from '@mui/icons-material/Bolt';
import Build from '@mui/icons-material/Build';
import Code from '@mui/icons-material/Code';
import Diamond from '@mui/icons-material/Diamond';
import Dns from '@mui/icons-material/Dns';
import Palette from '@mui/icons-material/Palette';
import TrackChanges from '@mui/icons-material/TrackChanges';

const ICONS = {
  'orange-diamond': Diamond,
  palette: Palette,
  zap: Bolt,
  target: TrackChanges,
  code: Code,
  server: Dns,
  tool: Build,
};

/**
 * 스킬 아이콘
 *
 * Props:
 * @param {string} icon - 아이콘 이름 [Required]
 * @param {string} color - 아이콘 색상 (orange-diamond 는 항상 주황색) [Required]
 *
 * Example usage:
 * <SkillIcon icon="zap" color="#1A8CFF" />
 */
export default function SkillIcon({ icon, color }) {
  const sx = { color: icon === 'orange-diamond' ? '#F57C00' : color };

  /** MUI 아이콘에 원자 모양이 없어 직접 그립니다. */
  if (icon === 'atom') {
    return (
      <SvgIcon sx={sx}>
        <circle cx="12" cy="12" r="2" />
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </g>
      </SvgIcon>
    );
  }

  const Icon = ICONS[icon] ?? Code;
  return <Icon sx={sx} />;
}
