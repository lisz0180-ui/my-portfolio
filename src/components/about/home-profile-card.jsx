import { memo } from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';

/**
 * Home 탭 About Me 영역의 사이드 카드 (사진 + 기본 정보)
 *
 * Props:
 * @param {object} basicInfo - { name, education, major, experience, photo } [Required]
 *
 * Example usage:
 * <HomeProfileCard basicInfo={homeData.basicInfo} />
 */
function HomeProfileCard({ basicInfo }) {
  const { name, education, major, experience, photo } = basicInfo;
  const careers = experience.split(',').map((item) => item.trim()).filter(Boolean);

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
        p: 2,
        borderRadius: 2,
        border: '1px solid var(--color-border)',
        bgcolor: 'var(--color-bg-secondary)',
        fontSize: '0.9rem',
      }}
    >
      <Avatar
        src={photo || undefined}
        alt={`${name} 프로필 사진`}
        slotProps={{ img: { loading: 'lazy', decoding: 'async' } }}
        sx={{ width: 96, height: 96 }}
      />
      <Box sx={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>{name}</Box>
      <Box>{education} · {major}</Box>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {careers.map((career) => (
          <Box component="li" key={career}>{career}</Box>
        ))}
      </Box>
    </Box>
  );
}

export default memo(HomeProfileCard);
