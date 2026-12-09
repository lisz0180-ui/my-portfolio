import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { ContentAccordion, ProfileCard } from '../components/about';
import { BusinessSkillsSection, SkillsSection } from '../components/skills';
import { FeedbackSnackbar, SectionHeading } from '../components/ui';
import { usePortfolio } from '../hooks/use-portfolio';

/**
 * About Me 페이지 (기본 정보 카드 + 콘텐츠 아코디언 + 스킬)
 *
 * Example usage:
 * <Route path="/about" element={<AboutPage />} />
 */
export default function AboutPage() {
  const { aboutMeData, updatePhoto, updateSectionContent, addSkill, updateSkillLevel } = usePortfolio();
  const [expandedIds, setExpandedIds] = useState([aboutMeData.sections[0].id]);

  const [message, setMessage] = useState('');

  const handlePhotoChange = useCallback((photo) => {
    updatePhoto(photo);
    setMessage('프로필 사진을 바꿨어요.');
  }, [updatePhoto]);

  const handleSave = useCallback((id, content) => {
    updateSectionContent(id, content);
    setMessage('저장했어요.');
  }, [updateSectionContent]);

  const handleAddSkill = useCallback((skill) => {
    addSkill(skill);
    setMessage(`${skill.name} 스킬을 추가했어요.`);
  }, [addSkill]);

  const handleToggle = useCallback((id) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  return (
    <Box sx={{ width: '100%', bgcolor: 'var(--color-bg-secondary)' }}>
      <Container maxWidth="md" sx={{ px: { xs: 2, md: 3 }, py: { xs: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 6 } }}>
          <ProfileCard basicInfo={aboutMeData.basicInfo} onPhotoChange={handlePhotoChange} />
          <Box component="section" aria-labelledby="intro-title">
            <SectionHeading id="intro-title" title="소개" />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {aboutMeData.sections.map(({ id, title, content }) => (
                <ContentAccordion
                  key={id}
                  id={id}
                  title={title}
                  content={content}
                  isExpanded={expandedIds.includes(id)}
                  onToggle={handleToggle}
                  onSave={handleSave}
                />
              ))}
            </Box>
          </Box>
          <SkillsSection skills={aboutMeData.skills} onAddSkill={handleAddSkill} onLevelChange={updateSkillLevel} />
          <BusinessSkillsSection />
        </Box>
        <FeedbackSnackbar message={message} onClose={() => setMessage('')} />
      </Container>
    </Box>
  );
}
