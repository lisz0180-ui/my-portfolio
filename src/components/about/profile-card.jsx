import { memo } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import { cardStyle } from './about-styles';
import CareerList from './career-list';
import ProfilePhoto from './profile-photo';

/**
 * 기본 정보 카드 (사진, 이름, 학력, 전공, 커리어, 경력)
 *
 * Props:
 * @param {object} basicInfo - { name, education, major, career, experience, photo } [Required]
 * @param {function} onPhotoChange - 사진이 선택되면 data URL 을 전달 [Required]
 *
 * Example usage:
 * <ProfileCard basicInfo={data.basicInfo} onPhotoChange={handlePhotoChange} />
 */
function ProfileCard({ basicInfo, onPhotoChange }) {
  const { name, education, major, career, experience, photo } = basicInfo;

  return (
    <Card component="section" elevation={0} aria-label="기본 정보" sx={cardStyle}>
      <CardContent sx={{ p: { xs: 3, md: 5 } }}>
        <Grid container spacing={{ xs: 2, md: 5 }} sx={{ alignItems: 'center', mb: { xs: 3, md: 4 } }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <ProfilePhoto photo={photo} name={name} onChange={onPhotoChange} />
          </Grid>
          <Grid size={{ xs: 12, sm: 8 }}>
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
              <Box component="h1" sx={{ m: 0, mb: 1, fontSize: { xs: '2.25rem', md: '3rem' }, lineHeight: 1.2 }}>
                {name}
              </Box>
              <Box sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.6, color: 'var(--color-text-secondary)' }}>
                {education} · {major}
              </Box>
              <Box sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.6, fontWeight: 700 }}>{career}</Box>
            </Box>
          </Grid>
        </Grid>
        <CareerList experience={experience} />
      </CardContent>
    </Card>
  );
}

export default memo(ProfileCard);
