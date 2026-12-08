import { useCallback, useMemo, useState } from 'react';
import { aboutMeData as initialAboutMe } from '../components/about/about-data';
import { skillsData } from '../components/skills/skills-data';
import { getTopSkills } from '../utils/skills';
import { summarize } from '../utils/summarize';
import { PortfolioContext } from './portfolio-context';

const HOME_SKILL_COUNT = 4;
const SUMMARY_LENGTH = 100;

/**
 * About Me 와 Home 이 함께 쓰는 데이터 저장소
 *
 * Props:
 * @param {node} children - 데이터를 사용할 하위 트리 [Required]
 *
 * Example usage:
 * <PortfolioProvider><App /></PortfolioProvider>
 */
export default function PortfolioProvider({ children }) {
  const [aboutMeData, setAboutMeData] = useState(() => ({ ...initialAboutMe, skills: skillsData }));

  const updatePhoto = useCallback((photo) => {
    setAboutMeData((prev) => ({ ...prev, basicInfo: { ...prev.basicInfo, photo } }));
  }, []);

  const updateSectionContent = useCallback((id, content) => {
    setAboutMeData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => (section.id === id ? { ...section, content } : section)),
    }));
  }, []);

  const addSkill = useCallback((skill) => {
    setAboutMeData((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
  }, []);

  const updateSkillLevel = useCallback((id, level) => {
    setAboutMeData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) => (skill.id === id ? { ...skill, level } : skill)),
    }));
  }, []);

  /** 홈 탭용 데이터: aboutMeData 가 바뀔 때만 다시 계산합니다. */
  const homeData = useMemo(() => ({
    content: aboutMeData.sections
      .filter((section) => section.showInHome)
      .map(({ id, title, content }) => ({ id, title, summary: summarize(content, SUMMARY_LENGTH) })),
    skills: getTopSkills(aboutMeData.skills, HOME_SKILL_COUNT),
    basicInfo: aboutMeData.basicInfo,
  }), [aboutMeData]);

  const getHomeData = useCallback(() => homeData, [homeData]);

  const value = useMemo(
    () => ({
      aboutMeData,
      setAboutMeData,
      getHomeData,
      updatePhoto,
      updateSectionContent,
      addSkill,
      updateSkillLevel,
    }),
    [aboutMeData, getHomeData, updatePhoto, updateSectionContent, addSkill, updateSkillLevel],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}
